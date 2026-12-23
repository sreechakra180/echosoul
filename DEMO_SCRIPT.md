# Demo script: EchoSoul: Character Chat

Video: [watch the video](https://sreechakra180.github.io/project-videos/echosoul/) (3:12, 1080p)

| Time | On screen | Narration |
|---|---|---|
| 0:00 | The idea, on the live app | Most chatbots sound the same, whoever they play. EchoSoul gives each character a short, fixed personality. |
| 0:07 | The idea, on the live app | I create an account in the running app. |
| 0:11 | The idea, on the live app | The dashboard sorts the characters into groups. I pick Sherlock Holmes. |
| 0:17 | The chat | The chat opens. This is demo mode, so the replies are fixed lines, marked as demo. No model is answering. |
| 0:25 | What it can do | These are the main features. Account registration and login. Characters grouped by category. A personality prompt for each character. |
| 0:34 | What it can do | Also: saved chat history. Demo mode that needs no keys. |
| 0:40 | Architecture | Plain web pages talk to one Express server. |
| 0:43 | Architecture | The server adds the personality of the character before anything goes to the model. |
| 0:48 | Architecture | In live mode a Groq model answers. In demo mode, fixed lines do. |
| 0:54 | Architecture | Users and messages are stored in Supabase, or in memory for the demo. |
| 0:59 | One run, step by step | Here is one run, step by step. Register or log in. Create a chat with a character. Store the message. |
| 1:06 | One run, step by step | Then: ask the model with the personality prompt, or use a demo line. Store and show the reply. |
| 1:14 | How the code is organised | The code has 5 main parts: server, demo mode, pages, characters and settings. |
| 1:21 | How the code is organised | The best place to start reading is the first one. Its job: API, auth, prompts. |
| 1:28 | Building the conversation | If a character has no personality of its own, a general one is used. |
| 1:33 | Building the conversation | The whole chat is sent each time, so the model remembers it. Long chats will become slow and costly. |
| 1:40 | Short answers, on purpose | Answers are limited to forty tokens, which keeps them quick and in character. |
| 1:45 | Short answers, on purpose | The model name is old, so check it before going live. |
| 1:49 | Is this your chat? | Before a message is saved, the server checks that the chat belongs to you. That is an easy check to forget. |
| 1:56 | The admin door | This check guards the list of every chat. Without the right admin key, the server refuses. With no key set, it stays closed. |
| 2:05 | The admin door | I added it late. Before that, anyone could read every chat. |
| 2:10 | The default secret | Also, if no secret is set, tokens are signed with a default that anyone can read here. |
| 2:16 | Running without accounts | I added this demo mode. It copies the few database calls the server makes, so the project runs with no keys. |
| 2:24 | Design choices | Why is it built this way? Short prompts keep answers in character. |
| 2:29 | Design choices | Another choice: demo mode uses the same code path as live mode, except for data and model. |
| 2:36 | What a reviewer should know | Fix security first: the server should refuse to start without its own token secret. |
| 2:42 | What a reviewer should know | The log also prints messages from users. That is private text, and should not be there. |
| 2:48 | What a reviewer should know | Some characters are real people. The page must say that the words are not theirs. |
| 2:54 | What a reviewer should know | There are no automated tests yet. |
| 2:57 | Run it yourself | To run it yourself, there are two commands. You find them in the README. |
| 3:01 | Run it yourself | Its status today: demo mode, live tested without keys. |
| 3:06 | Closing card | With those fixes, it is a good small example of a complete chat product. |

<!-- detailed-video:end -->
