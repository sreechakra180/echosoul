# EchoSoul: Character Chat

Chat with historical and fictional characters that answer in their own voice.

<!-- demo:start -->
[![Watch the demo of EchoSoul: Character Chat](https://sreechakra180.github.io/project-videos/echosoul/thumb.jpg)](https://sreechakra180.github.io/project-videos/echosoul/)

**[Watch the video](https://sreechakra180.github.io/project-videos/echosoul/)** (3:21, AI voice) · [Google Drive](https://drive.google.com/file/d/1NnBwfNiA22RJRTtTK-ibh9f0BbqI-o5N/view) · **[MP4 file](https://sreechakra180.github.io/project-videos/echosoul/video.mp4)** · [Architecture](./ARCHITECTURE.md) · [Narration script](./DEMO_SCRIPT.md)

**Status:** Demo mode - live tested without keys
<!-- demo:end -->

## The problem

General chatbots sound the same whoever they pretend to be. EchoSoul gives each character a short, fixed personality.

## What it does

- Account registration and login
- Characters grouped by category
- A personality prompt for each character
- Saved chat history
- Demo mode that needs no keys

## How it works

```mermaid
flowchart LR
    n00["Web pages<br/>Login, dashboard, chat"]
    n10["Express API<br/>JWT checks"]
    n20["Personality prompts<br/>One per character"]
    n30["Groq model<br/>Live mode"]
    n31["Fixed replies<br/>Demo mode"]
    n40["Supabase<br/>Or memory in demo"]
    n00 --> n10
    n10 --> n20
    n20 --> n30
    n20 --> n31
    n30 --> n40
    n31 --> n40
```

| Part | Where | What it does |
|---|---|---|
| Server | `server.js` | API, auth, prompts |
| Demo mode | `demo-mode.js` | In-memory data and fixed replies |
| Pages | `public/` | Login, dashboard, chat |
| Characters | `data/characters.json` | Categories and names |
| Settings | `.env.example` | Variables to fill in |

## Design decisions

- Short prompts keep answers in character
- Demo mode uses the same code path as live mode, except for data and model

## Run it

```
npm install
npm start   (no keys needed: demo mode)
```

## Built with

Node.js, Express, Supabase, JWT, bcrypt, Groq API, HTML and Tailwind

## Known limits

- Recorded in demo mode: replies are fixed lines
- The admin chat list uses one shared key, not a separate admin account
- The live model name in server.js may need updating
- Characters include real people: say clearly that replies are not theirs
