# Adhikar.ai

An AI-assisted Indian legal information and notice-drafting application with a curated statutory reference, Groq inference, and deterministic server-side fallbacks.

[Website](https://adhikar.ai.kuberbassi.com/) · [Issues](https://github.com/kuberbassi/adhikar-ai/issues)

**For information and draft preparation only.** Neither AI output nor a keyword match is verified legal advice. Citations, facts, deadlines and drafts can be wrong or outdated; consult a qualified legal professional and check authoritative sources before acting.

## How the application works

```mermaid
flowchart TD
    U[User describes a case] --> API[Express analysis endpoint]
    API --> G{Groq configured and response usable?}
    G -->|Yes| AI[LLM JSON: issue, act, section, score and suggestions]
    G -->|No| RULES[Server keyword rules and predefined response]
    AI --> REVIEW[Review analysis]
    RULES --> REVIEW
    REF[Curated acts and section summaries] --> SEARCH[Searchable legal reference page]
    KNOWN[Server act-name list] --> AI
    REVIEW --> DRAFT[Groq draft or server template]
    DRAFT --> PDF[Editable text and browser-side jsPDF export]
```

1. The client sends the complaint and optional evidence filename and type to `/api/analyze`. When a Groq key is configured, the server requests structured JSON from Llama 3.3 70B. It checks for required fields and checks the returned act name against a server-maintained list; it does **not** independently validate the cited section or legal conclusion.
2. If Groq is unavailable or its response is unusable, the server checks the complaint against ordered keyword rules and returns a predefined category, citation, summary, recommendations and score. This fallback runs on the server without Groq, but the application still requires its backend and a network connection; it is not an offline browser mode. A keyword match is not legal reasoning and may miss context or produce an inappropriate result.
3. The separate IP advisor uses its own Groq prompt and checks for basic response fields, or returns a predefined domain/keyword-based response. It is not validated against the full legal database. The analysis endpoint does not currently identify the selected path in its response; the IP advisor returns a `source` field.
4. Notice drafting similarly tries Groq and falls back to a server template. Users can review and edit the text before generating an A4 PDF in the browser using jsPDF.

## Statutory reference and confidence

The client seed in `client/src/data/legalDatabase.js` represents acts with a name, category and sections, each with a section identifier, title and description; some entries also include source links, notes and verification dates. The legal reference page searches those fields with case-insensitive text matching and filters by category. It starts with the bundled seed and can replace it with data from `/api/laws`, which uses configured Firebase data or the seed. These are curated summaries, not a complete or automatically current statement of the law.

The searchable database is **not** used as a retrieval system that supplies each section to the analysis prompt. General analysis uses a separate act-name list and a model prompt; keyword fallback uses hard-coded mappings. A score in the UI is either model-generated and adjusted by the server or a fixed value in a fallback rule. It is not calibrated against outcomes, an independent verification of a citation, or a probability that a legal conclusion is correct.

## Documents and data flow

- The browser sends case text to the server. If Groq is enabled, the server sends the relevant complaint or drafting details to Groq for inference.
- When Firebase Realtime Database is configured, the server attempts to store case details, analysis, IP and user-agent information; draft updates can include the draft and provided name, email and phone. Without Firebase, its persistence adapter returns without saving. Request logs can also include IP and user-agent data.
- Evidence file contents are read in the browser. The analysis and drafting requests send the file name and type, not the file contents. The PDF may embed supported image evidence; other document formats are referenced for separate attachment, not merged into the PDF.
- PDF generation happens in the browser, but that does not make the preceding analysis or drafting requests local or private by itself. Review the deployment's configuration and provider policies before submitting sensitive information.
- The `/api/audit/:caseId` endpoint is disabled unless the server has an `AUDIT_ACCESS_TOKEN` configured. An operator must send it as a bearer token to retrieve a record; never include this secret in client-side code. Restrict who can access and operate the deployment and review Firebase rules and logging separately.

## Development

Requires Node.js and npm. The Groq key is optional; fallback rules require the running Express server. Firebase persistence is optional and requires its database URL and service-account configuration.

```bash
git clone https://github.com/kuberbassi/adhikar-ai.git
cd adhikar-ai
npm install
npm install --prefix server
npm install --prefix client
npm run dev
```

Configure `server/.env` using `server/.env.example`; do not commit credentials. The client runs at `http://localhost:5173` and the API defaults to port 5000.

| Path | Purpose |
| --- | --- |
| `client/src/data/legalDatabase.js` | Curated reference seed |
| `client/src/pages/LegalDatabasePage.jsx` | Client-side search and category filter |
| `server/services/ai.js` | Groq prompts and response checks |
| `server/routes/` | Analysis, draft and IP fallback routes |
| `server/services/firebase.js` | Optional persistence and reference cache |
| `client/src/components/Dashboard.jsx` | Draft editing and client-side PDF generation |

Run `npm test --prefix server` for the audit access-control tests. The root `npm test` script remains a placeholder.

[AGPL-3.0-only](LICENSE) · [Kuber Bassi](https://kuberbassi.com/)


Copyright © 2026 Adhikar.ai. Original project source code is licensed under the [GNU Affero General Public License v3.0 only](LICENSE). Third-party components and assets retain their own licenses and notices.
