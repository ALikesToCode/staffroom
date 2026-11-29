import type { Gaps } from '../app/storage';
import type { Violation } from '../core/gate';
import { notSentLine } from '../core/needs';
import { listedParts, sameForm } from '../core/rules';
import type { Entity, Kind, Task, Where } from '../core/types';
import { RESERVED } from '../core/vault';
import { CloudText } from './parts';

const LESSON_HELD_WHY = new Set([
  'a name in the lesson lines, which are sent as written',
  'a withheld private detail in the lesson lines',
]);

export interface ReviewCardProps {
  violations: Violation[];
  nothingWithheld: boolean;
  partOfNote: boolean;
  guardWhere: Where;
  guardGaps: Gaps;
  notePartsCount: number;
  replay: boolean;
  taskLabel: Task['label'];
  outgoing: string;
  isLesson: boolean;
  activeNeed: string | null;
  onHoverNeed: (letter: string | null) => void;
  notSentCount: number;
  needsCount?: number;
  withheldCount?: number;
  customNeeds?: readonly string[];
  entities?: readonly Entity[];
  classList?: readonly string[];
  lockedKinds?: readonly Kind[];
  onEditLesson?: () => void;
  onToggleEntity?: (e: Entity) => void;
  releaseAsk?: string | null;
  onReleaseConfirm?: (id: string) => void;
  onReleaseCancel?: () => void;
  unconfirmAsk?: string | null;
  onUnconfirmConstraint?: (id: string) => void;
  onUnconfirmCancel?: () => void;
}

export function ReviewCard({
  violations,
  nothingWithheld,
  partOfNote,
  guardWhere,
  guardGaps,
  notePartsCount,
  replay,
  taskLabel,
  outgoing,
  isLesson,
  activeNeed,
  onHoverNeed,
  notSentCount,
  needsCount = 0,
  withheldCount = 0,
  customNeeds,
  entities = [],
  classList = [],
  lockedKinds = [],
  onEditLesson,
  onToggleEntity,
  releaseAsk = null,
  onReleaseConfirm,
  onReleaseCancel,
  unconfirmAsk = null,
  onUnconfirmConstraint,
  onUnconfirmCancel,
}: ReviewCardProps) {
  const classListSet = new Set(classList.flatMap((n) => [n, ...listedParts(n)]).map(sameForm));
  const stopItems = violations.map((v) => {
    const isCustomAck = v.what.startsWith('Need ') && v.why.includes('your own words');
    let held: { entity: Entity; locked: boolean } | undefined;
    if (isLesson && LESSON_HELD_WHY.has(v.why) && !classListSet.has(sameForm(v.what))) {
      const needle = sameForm(v.what);
      const matched = entities.filter(
        (e) => e.withheld && e.category !== RESERVED && e.surfaces.some((s) => sameForm(s) === needle),
      );
      if (matched.length > 0) {
        held = { entity: matched[0], locked: matched.some((e) => lockedKinds.includes(e.kind)) };
      }
    }
    return { v, isCustomAck, held };
  });

  const customAckOnly = stopItems.length > 0 && stopItems.every((s) => s.isCustomAck);
  const hasCustomAck = stopItems.some((s) => s.isCustomAck);
  const heldOnly = stopItems.length > 0 && stopItems.every((s) => s.held !== undefined);
  const hasHeld = stopItems.some((s) => s.held !== undefined);

  const stopHeading = heldOnly
    ? violations.length === 1
      ? '1 word in your lesson lines is on your hidden list.'
      : `${violations.length} words in your lesson lines are on your hidden list.`
    : customAckOnly
      ? `${violations.length} ${violations.length === 1 ? 'custom need' : 'custom needs'} must be ticked before sending`
      : hasCustomAck || hasHeld
        ? `${violations.length} ${violations.length === 1 ? 'item' : 'items'} must be checked before sending`
        : `${violations.length} ${violations.length === 1 ? 'name or number' : 'names or numbers'} must be hidden first`;

  return (
    <article className="card outbox waiting">
      <div className="card-head">
        <h3>Ready to send</h3>
        <span className={violations.length === 0 ? 'gate pass' : 'gate stop'}>
          {violations.length === 0 ? (
            <>
              <span>No names or numbers found. Please read it once.</span>
              <code className="gate-tag">Exit gate: 0 found</code>
            </>
          ) : (
            <>
              <span>{stopHeading}</span>
              <code className="gate-tag">Exit gate: {violations.length} stopped</code>
            </>
          )}
        </span>
      </div>

      {stopItems.length > 0 && (
        <ul className="stops">
          {stopItems.map(({ v, held }, i) =>
            held ? (
              <li key={i} className="stop-held">
                {held.locked ? (
                  <>
                    <p>“{v.what}” is in your lesson lines and is also hidden as private. Your school keeps this kind hidden.</p>
                    {!replay && onEditLesson && (
                      <div className="stop-actions">
                        <button type="button" className="secondary small" onClick={onEditLesson}>
                          Change the lesson lines
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <p>
                      “{v.what}” is in your lesson lines and is also hidden as private. Take it out of the lesson lines, or say it is not
                      private.
                    </p>
                    {!replay && (onEditLesson || onToggleEntity) && (
                      <div className="stop-actions">
                        {onEditLesson && (
                          <button type="button" className="secondary small" onClick={onEditLesson}>
                            Change the lesson lines
                          </button>
                        )}
                        {onToggleEntity && (
                          <button type="button" className="secondary small" onClick={() => onToggleEntity(held.entity)}>
                            It is not private
                          </button>
                        )}
                      </div>
                    )}
                    {!replay && releaseAsk === held.entity.id && held.entity.withheld && (
                      <div className="confirm release-ask" role="group" aria-label={`Release ${held.entity.surfaces[0]}`}>
                        <p>
                          Your school&apos;s policy is not in force: the app is using its built-in defaults, so it cannot tell whether your
                          school allows this to be sent. Release “
                          {held.entity.surfaces[0].length > 60
                            ? `${held.entity.surfaces[0].slice(0, 60)}…`
                            : held.entity.surfaces[0]}
                          ” anyway?
                        </p>
                        <div className="actions">
                          <button type="button" className="secondary small" onClick={() => onReleaseConfirm?.(held.entity.id)}>
                            Release it
                          </button>
                          <button type="button" className="link" onClick={() => onReleaseCancel?.()}>
                            Keep it withheld
                          </button>
                        </div>
                      </div>
                    )}
                    {!replay && unconfirmAsk === held.entity.id && held.entity.withheld && (
                      <div className="confirm release-ask" role="group" aria-label={`Release ${held.entity.surfaces[0]}`}>
                        <p>
                          You confirmed a constraint in these words, so they stay withheld. Unconfirm it first; then you can release them.
                        </p>
                        <div className="actions">
                          <button type="button" className="secondary small" onClick={() => onUnconfirmConstraint?.(held.entity.id)}>
                            Unconfirm the constraint
                          </button>
                          <button type="button" className="link" onClick={() => onUnconfirmCancel?.()}>
                            Keep it withheld
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </li>
            ) : (
              <li key={i}>
                <b>{v.what}</b> {v.why}
              </li>
            ),
          )}
        </ul>
      )}

      {/* Plain-words summary right above the exact outgoing text, so a teacher sees what goes and what stays at a glance. */}
      <div className="send-summary" aria-label="What leaves and what stays">
        <p>
          <b>Going to Google&apos;s Gemini:</b>{' '}
          {isLesson
            ? needsCount > 0
              ? `your lesson topic and ${needsCount} distinct ${needsCount === 1 ? 'need' : 'needs'} (shared needs merged under one letter, without names).`
              : 'your lesson topic only, without names.'
            : `your approved note for ${taskLabel.toLowerCase()}, without names.`}
        </p>
        <p>
          <b>Staying on this computer:</b> {withheldCount} {withheldCount === 1 ? 'name or private detail' : 'names and private details'}
          {isLesson && notSentCount > 0
            ? ` · all ${notSentCount} ${notSentCount === 1 ? 'sentence' : 'sentences'} of your notebook`
            : ''}.
        </p>
      </div>

      {/* What the guard did not cover is said here, beside the gate: before the text, and above the tick. */}
      {nothingWithheld && (
        <p className="caution strong" role="alert">
          {partOfNote
            ? 'Nothing is withheld. The sentences of your note below are exactly as you wrote them: every name and every detail in them will be sent to Google\'s Gemini.'
            : 'Nothing is withheld. The text below is your note exactly as you wrote it: every name and every detail in it will be sent to Google\'s Gemini.'}
        </p>
      )}
      {guardWhere === 'ON_DEVICE' && guardGaps.unread.length > 0 && (
        <p className="caution">
          {isLesson
            ? `The on-device model could not read ${guardGaps.unread.length} of the ${notePartsCount} parts of your note (${guardGaps.unread.map((i) => `part ${i + 1}`).join(', ')}). Nothing from your notebook is sent, though some pupil needs in ${guardGaps.unread.length === 1 ? 'that part' : 'those parts'} may not have been spotted.`
            : `The on-device model could not read ${guardGaps.unread.length} of the ${notePartsCount} parts of your note (${guardGaps.unread.map((i) => `part ${i + 1}`).join(', ')}). They are listed on the computer side, under what is hidden. Check ${guardGaps.unread.length === 1 ? 'it' : 'them'} yourself before you send.`}
        </p>
      )}
      {guardGaps.dropped > 0 && (
        <p className="caution">
          {isLesson
            ? `The on-device model also listed ${guardGaps.dropped} unanchored ${guardGaps.dropped === 1 ? 'phrase' : 'phrases'}. Nothing from your notebook is sent; check the needs list on the left if any pupil adjustment is missing.`
            : `The on-device model also listed ${guardGaps.dropped} unanchored ${guardGaps.dropped === 1 ? 'phrase' : 'phrases'} (often paraphrases rather than exact words in your note). Read the text below to be sure no real name or private detail remains.`}
        </p>
      )}
      {guardGaps.partial > 0 && (
        <p className="caution">
          {isLesson
            ? `${guardGaps.partial} private ${guardGaps.partial === 1 ? 'detail was' : 'details were'} matched to your note only in part. Nothing from your notebook is sent; check the needs list on the left if any pupil adjustment is missing.`
            : `${guardGaps.partial} private ${guardGaps.partial === 1 ? 'detail was' : 'details were'} matched to your note only in part. The matching words were hidden. Read the text around each private detail and mark what is left.`}
        </p>
      )}
      <p className={isLesson ? 'boundary-say' : 'hint'}>
        {isLesson ? (
          <b>Nothing from your notebook is sent. Only these lines.</b>
        ) : (
          `${replay ? 'The exact text that was sent on the day' : 'The exact text that will be sent'}, for: ${taskLabel.toLowerCase()}.`
        )}
      </p>
      <div className="wire">
        <CloudText
          text={outgoing}
          activeNeed={isLesson ? activeNeed : undefined}
          onHoverNeed={isLesson ? onHoverNeed : undefined}
          customNeeds={isLesson ? customNeeds : undefined}
        />
      </div>
      {!replay && notSentCount > 0 && <p className="hint">{notSentLine(notSentCount)}</p>}
      {nothingWithheld && (
        <p className="hint">
          {partOfNote
            ? 'A record holds the text you approved. Here that is the sentences of your note that are sent, as written.'
            : 'A record holds the text you approved. Here that is your whole note, as written.'}
        </p>
      )}
    </article>
  );
}
