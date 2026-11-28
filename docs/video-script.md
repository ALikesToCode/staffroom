# Staffroom: Video Script (`v12` — `staffroom-demo-v12.mp4`)

- **Total duration**: `174.69s` (`2m 54.69s`, `ffprobe` `174.70s`, strictly under `2:55` and Devpost's `3:00` limit), `1920x1080` `30fps` H.264/AAC (NVENC), zoomed 2x DPI Chrome 158 captures on frozen commit `31c2bbf` (`main-CXeu7Cmh.js`) + structural zero-prose outgoing payload (`824` chars), strict device/cloud corner badge synchronization (zero pupil names ever shown under the cloud badge), pre-click states before scan and guard, on-device check verification, `WRITTEN ON THIS COMPUTER` offline lane header, and all 6 model-calling steps in `How it ran` (`Inspect`), Maya 2 (`Nivedita`) narration with inter-shot pauses, burned-in captions + [`staffroom-demo-v12.srt`](file:///home/mysterious/Videos/staffroom-demo-v12.srt).

## Shot list & voiceover (`p01`–`p09`)

1. **`0:00.00 – 0:21.68` (`21.68s`, `p01`) — The problem**
   > A teacher's notebook says things like this. Tanvi misses every Tuesday for the clinic with her grandmother. Her family has no phone at home. A lesson plan that knew this would be a better plan. But a note like that should not go to a cloud model, and stripping forty children's details out by hand every night does not last.

2. **`0:21.68 – 0:36.58` (`14.90s`, `p02`) — What Staffroom is (the door)**
   > Staffroom is a lesson planner built on Firebase AI Logic hybrid inference. The model on the device reads the note. The model in the cloud writes the lesson. A door stands between them.

3. **`0:36.58 – 1:07.87` (`31.29s`, `p03`) — Notebook scan & on-device guard (`ONLY_ON_DEVICE`)**
   > She types her notes, or photographs the page, and Gemini Nano reads the handwriting in the browser. Then the guard runs, still on the device. Fixed rules catch names, phone numbers and roll numbers. Gemini Nano catches what rules miss. Here it found the Tuesday clinic visit. On the left is what stays here. On the right is all the cloud is told. Need E, away on Tuesdays. No name, no reason.

4. **`1:07.87 – 1:20.45` (`12.58s`, `p04`) — Teacher review & approval (`824` chars, zero notebook text)**
   > Nothing from her notebook is sent. Only these lines. Eight hundred and twenty-four characters, checked for every name and number the device knows. Then she approves.

5. **`1:20.45 – 1:45.90` (`25.45s`, `p05`) — Cloud lesson (`PREFER_IN_CLOUD`) & restoring each child on device**
   > Gemini Flash-Lite in the cloud writes tomorrow's lesson for the whole class, and one adjustment for each lettered need. It never learns whose need it is. Back in the browser, the device puts each adjustment beside the right child. Need E lands beside Tanvi. Gemini Nano then checks each step against what the teacher confirmed, on the device.

6. **`1:45.90 – 2:04.08` (`18.18s`, `p06`) — One-click sheets, separate print copies & exit ticket**
   > One click writes the board work, the class worksheet and Tanvi's catch-up sheet. The class copy prints with letters only. The teacher's copy, with names, is never sent anywhere. After the lesson she marks who did not get it, and that shapes the next plan.

7. **`2:04.08 – 2:14.42` (`10.34s`, `p07`) — Offline fallback (`PREFER_IN_CLOUD, fell back`)**
   > School Wi-Fi drops. The same button still works. Gemini Nano writes the lesson on the device instead, and the page says so.

8. **`2:14.42 – 2:41.07` (`26.65s`, `p08`) — Proof (`How it ran`, network log & 45-note boundary card)**
   > Inspect shows where each step ran. Six steps across three modes, and five made zero server requests. On forty-five invented notes, the old pass-through build leaked thirteen details even with Gemini Nano. With the structural boundary, zero leaked in every run, while Gemini Nano lifted useful needs found from thirty-four to fifty-five percent.

9. **`2:41.07 – 2:54.69` (`13.62s`, `p09`) — Closing card**
   > Staffroom. Your device knows the child. The cloud only knows the need. Every pupil in this video is invented. The live app and the code are linked below.
