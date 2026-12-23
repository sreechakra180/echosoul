# Architecture: EchoSoul: Character Chat

## Overview

General chatbots sound the same whoever they pretend to be. EchoSoul gives each character a short, fixed personality. Chat with historical and fictional characters that answer in their own voice.

## Diagram

```mermaid
flowchart LR
  n0["Web pages<br/><small>Login, dashboard, chat</small>"]
  n1["Express API<br/><small>JWT checks</small>"]
  n2["Personality prompts<br/><small>One per character</small>"]
  n3["Groq model<br/><small>Live mode</small>"]
  n4["Fixed replies<br/><small>Demo mode</small>"]
  n5["Supabase<br/><small>Or memory in demo</small>"]
  n0 --> n1
  n1 --> n2
  n2 --> n3
  n2 --> n4
  n3 --> n5
  n4 --> n5
```

## Components

| Component | Location | Responsibility |
|---|---|---|
| Server | `server.js` | API, auth, prompts |
| Demo mode | `demo-mode.js` | In-memory data and fixed replies |
| Pages | `public/` | Login, dashboard, chat |
| Characters | `data/characters.json` | Categories and names |
| Settings | `.env.example` | Variables to fill in |

## Data flow

1. Register or log in
2. Create a chat with a character
3. Store the message
4. Ask the model with the personality prompt, or use a demo line
5. Store and show the reply

## Key design decisions

- Short prompts keep answers in character
- Demo mode uses the same code path as live mode, except for data and model

## Limitations and current status

**Status:** Demo mode - live tested without keys

- Recorded in demo mode: replies are fixed lines
- The admin chat list uses one shared key (`ADMIN_KEY`), not a separate admin account
- The live model name in server.js may need updating
- Characters include real people: say clearly that replies are not theirs
- `JWT_SECRET` has a default value in the code: set your own
- The server log prints messages from users
