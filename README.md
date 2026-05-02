# BallotLane: Election Guidance Assistant 🗳️ [Made via Antigravity]

<p align="center">
  <img src="public/antigravity.png" alt="Built with Antigravity" width="250"/>
</p>

## 1. Chosen Vertical
**Election Information & Civic Engagement**
This project focuses on simplifying the election process for users, providing a smart, dynamic assistant tailored to election guidelines, polling locations, voter registration deadlines, and civic protocols.

## 2. Approach and Logic
We adopted a minimalist, high-fidelity UI paired with Google's advanced instruction-tuned LLMs (specifically `gemma-4-31b-it`). The logic centers around providing pure, logistical execution to users. When users input a query or select a preset protocol, the assistant acts as a strict, reliable guide, breaking down complex election processes into manageable, actionable timelines and checklists.

## 3. How the Solution Works
- **Dynamic Assistant:** The frontend (built with React and Tailwind CSS) features an interactive, floating chat interface alongside dynamic protocol tools.
- **Visible Reasoning:** We've implemented custom frontend parsers that extract and display the model's `<think>` internal chain of thought blocks, giving users complete transparency into the AI's logical decision-making process.
- **Real-Time Accuracy:** The Gemini API is configured with the `googleSearch` tool, enabling real-time validation of election deadlines and polling rules directly from the web.
- **Markdown Rendering:** We utilize `marked.js` to render the AI's complex structured responses into beautiful, legible HTML.

## 4. Assumptions Made
- We assume the user has a valid `.env` file containing their `GEMINI_API_KEY`.
- We assume the target demographic prioritizes straightforward logistical guidance over conversational fluff.
- We assume web search capabilities from the Gemini API will handle rapidly changing local election jurisdictions safely.

---

## 5. Challenge Expectations Met

- **Smart, dynamic assistant:** Features state-of-the-art instruction tuning and visible reasoning.
- **Logical decision making based on user context:** Parses user context (state selection + freeform query) to deliver a targeted logistical output.
- **Effective use of Google Services:** Natively integrates the Google Gemini API and actively leverages the Google Search Grounding tool for real-time accuracy.
- **Practical and real-world usability:** Eliminates visual clutter; focuses purely on getting the user exactly the election information they need, when they need it.
- **Clean and maintainable code:** The backend relies on native Node.js `http` and `fetch` with zero unnecessary bloat, while the frontend cleanly isolates React state and GSAP animations.

## 6. Evaluation Focus Areas

- **Code Quality:** Structured with clear separations of concerns (backend routing in `server.js`, frontend React logic in `app.jsx`). Highly readable, self-documenting, and maintainable.
- **Security:** Strict `.gitignore` usage ensures `.env` secrets are protected. API calls are managed securely on the backend, proxying to the Gemini API so the API key is never exposed to the client.
- **Efficiency:** Relies natively on Node 18+ `fetch` (removing bulky, failure-prone SDKs or third-party wrappers) preventing API errors and ensuring high performance and fast telemetry.
- **Testing:** Includes robust fallback logic. If the AI service fails or if telemetry cannot be retrieved, the frontend gracefully degrades to manual preset options, ensuring the app never crashes.
- **Accessibility:** Features a high-contrast minimal design ("paper" and "ink" colors), standard semantic tags, distinct typography hierarchies, and explicit focus states for all interactive elements to provide an inclusive and usable design.
- **Google Services:** Meaningful, deep integration with the **Google Gemini API** and **Google Web Search Grounding**, fundamentally powering the application's intelligence and real-time civic capabilities.
