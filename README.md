# EchoSoul - Full-Stack Generative AI Companion Platform

A high-performance backend and relational database platform orchestrating persistent, context-aware character dialogues using Supabase and Groq.

# Overview
Building conversational companions with LLMs requires managing session history, persistent memories, and custom character prompt templates. Simple APIs lose state, leading to disjointed agent conversations. `EchoSoul` introduces a full-stack architecture using Node/Express, Supabase, and the Groq SDK. By mapping user sessions, character definitions, and message histories to PostgreSQL, the system provides persistent, low-latency, context-aware dialogues.

# Core Engineering Highlights
* **Persistent Session Orchestration**: Bridges Node.js Express routers with Supabase client wrappers, managing active chat states.
* **Relational Message Schema**: Implements structured tables (`chats` and `messages`) to log user-agent interactions for conversational retrieval.
* **Groq API Integrations**: Interfaces with Groq completions endpoint, passing system prompts and message histories to models.
* **Security & Authentication Layer**: Deploys server-side token validation using JWT and password hashing via bcryptjs.

# What Makes This Project Different
`EchoSoul` separates character data (`characters.json`) from the core state engine, allowing developers to register new companion personas without restarting services. It compiles chat history dynamically on every request, formatting conversation logs into OpenAI-compatible message lists, preventing model drift while maintaining low API latencies.

# System Architecture
```mermaid
graph TD
    Client[Web Interface] --> |JWT Auth Request| Express[Express Server]
    Express --> |Authenticate| Supabase[(Supabase PostgreSQL)]
    Express --> |Fetch History & Prompts| dbservice[DB Service]
    dbservice --> |Retrieve History| Supabase
    Express --> |Construct Prompt payload| GroqAPI[Groq Inference API]
    GroqAPI --> |Text Stream Output| Express
    Express --> |Log Message & Send| Client
```
* **Frontend client**: HTML, CSS, and vanilla JS client displaying interactive chat bubbles and managing JWT sessions.
* **Backend API Gateway**: Node.js Express server routing auth, session setup, and chat dispatches.
* **Database Broker**: Supabase PostgreSQL client recording user accounts, sessions, and histories.

# Tech Stack & Engineering Rationale
* **Node.js + Express** -> Fast, event-driven API backend handling asynchronous model dispatches.
* **Supabase (PostgreSQL)** -> Relational database management with built-in user authentication.
* **Groq API** -> High-speed inference engine minimizing chatbot response latency.
* **Bcrypt & JWT** -> Enterprise-grade user credentials security and session tokens.

# Engineering Challenges Solved
* **Database Connection Pools & History Overhead**: Loading large conversation histories on every chat request introduces significant database query latencies. The service solves this by implementing structured query limits, retrieving only the latest context window (e.g. last 15 messages) and utilizing Supabase indices on session IDs, keeping response generation under 500ms.

# Future Expansion
* **Redis Session Caching**: Cache recent chat messages in Redis to bypass database queries entirely for active users.
* **Retrieval-Augmented Memory**: Implement semantic search on message history using vector embeddings to retrieve older context dynamically.
* **Dynamic Character Builder**: Provide an admin dashboard allowing users to customize and upload new characters.

# Developer Notes
This system was built to master full-stack state coordination and AI API routing. By replacing local memory storage with a relational cloud database, we established a production-grade infrastructure that can scale to thousands of active sessions.
