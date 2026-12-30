# Alan's Korean

A small Korean study app: flashcards, listening, role play, dictation, and a level test. It installs on a phone like an app and works offline.

- `index.html`: the whole app
- `vocab.json`: words and grammar from the lessons with Inyoung
- `prog.json`: the A1 to C1 topics
- `listening.json`: dialogues, role plays, similar sounds, and the level test
- `voices/`: recorded Korean audio in a female and a male voice, plus an index
- `sw.js`, `manifest.webmanifest`, icons: installing and offline use

Progress is stored only on the phone that uses the app. Back it up from Settings.

The Korean audio is AI-generated speech, made with [Supertonic 3](https://huggingface.co/Supertone/supertonic-3) by Supertone.