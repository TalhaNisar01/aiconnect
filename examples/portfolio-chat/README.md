# AI Connect example: a portfolio assistant on a plain HTML page

A personal-portfolio page with no build step. One script tag from jsDelivr adds
`<aiconnect-chat>`, and each answer runs on the visitor's own AI account through
AI Wallet — the portfolio owner pays nothing per answer and holds no provider key.

Unlike the bookshop example, this page has no MCP server: the facts the assistant
may state live in the `system` prompt, which suits a small, fixed set of projects.
`projects.mjs` keeps the same catalog as data with a tested `searchProjects`
helper, ready to back an MCP `search_projects` tool if the portfolio grows.

## Run it

Replace `tpk_REPLACE_WITH_YOUR_SITE_KEY` in `index.html` with your site key
(see "The site key" in the root README), then serve the folder:

```bash
npx serve .
```

Open the page, connect your AI from the chat, and ask about the projects.

## Test the catalog helper

```bash
node --test projects.test.mjs
```

## Files

| File | What it does |
| --- | --- |
| `index.html` | The page, the script tag and the chat element with its system prompt and suggestions |
| `projects.mjs` | The project catalog plus `searchProjects` / `describeProject` helpers |
| `projects.test.mjs` | Unit tests for the helpers (Node's built-in test runner, no dependencies) |
