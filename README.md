<h1 align="center">moksy.</h1>
<p align="center">Document-driven API mocking for frontend development.</p>
<p align="center">Turn Word API agreements into working mock APIs without writing mock handlers or building a backend.</p>
<p align="center">
  <a href="https://github.com/Abohessuin/moksy-simulator">GitHub</a>
  ·
  <a href="#quick-start">Documentation</a>
  ·
  <a href="#dashboard">Dashboard</a>
</p>
<p align="center">
  <a href="https://www.npmjs.com/package/moksy"><img src="https://img.shields.io/npm/v/moksy.svg" alt="npm version"></a>
  <a href="https://github.com/Abohessuin/moksy-simulator/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-ISC-blue.svg" alt="ISC license"></a>
</p>

Moksy is a local API simulator that transforms structured Word (`.docx`) agreements into callable HTTP endpoints—without writing mock handlers or building a backend.

It helps frontend and backend teams develop in parallel, validate API contracts, and test application workflows before the real backend is ready.

## Features

- **Document-driven mocking** — Generate REST endpoints from Word API agreements.
- **Request validation** — Validate path parameters, queries, headers, and JSON bodies.
- **Realistic mock data** — Generate schema-compliant responses with optional deterministic seeding.
- **Stateful CRUD** — Simulate collections, filtering, searching, and pagination in memory.
- **Error simulation** — Switch between declared response statuses during development.
- **Built-in dashboard** — Explore endpoints and control mock responses through a local UI.
- **React DevTools** — Access the dashboard directly from your React application.

## Installation

```bash
npm install -D moksy
```

## Quick Start

### 1. Prepare an API agreement

Use the [API Agreement Template](./src/API_Agreement_Template.docx) to define your endpoints, or start with the [Completed Example](./templates/API_Agreement_Two_Examples.docx).

Save your agreement as `agreements/API_Agreement.docx`.

### 2. Configure Moksy

Create `simulator.config.json` in your project root:

```json
{
  "agreementPath": "./agreements/API_Agreement.docx"
}
```

### 3. Start the simulator

```bash
npx moksy start
```

Moksy automatically validates your agreement and starts the mock API server.

**Server:** `http://127.0.0.1:4500`

**Dashboard:** `http://127.0.0.1:4500/_moksy`

Your endpoints are now ready to use.

## Dashboard

Moksy includes a built-in dashboard for inspecting your API agreement, exploring available endpoints, and switching between declared mock responses.

You can also download the agreement template directly from the dashboard.

### Dashboard preview

Review the active agreement and runtime configuration:

![Moksy dashboard setup](docs/images/dashboard-setup.png)

Browse generated endpoints, request contracts, pagination fields, and response behavior:

![Moksy API catalog](docs/images/dashboard-api-catalog.png)

Test a complete mock API workflow from the development dashboard:

![Moksy API testing](docs/images/dashboard-testing.png)

### React Integration

Add the optional development-only launcher to your React application:

```javascript
import { MoksyDevtools } from 'moksy/react';

export function App() {
  return (
    <>
      {/* Your application */}

      {import.meta.env.DEV && <MoksyDevtools />}
    </>
  );
}
```

The launcher opens `/_moksy` on your application's origin. In local development, have your app's proxy forward `/_moksy` and its subpaths to the same Moksy server as your mock API requests. Keep the agreement's `basePath` on the API routes only. You can use `loadConfig({ configPath: "./simulator.config.json" })` and `getMoksyServerOrigin(config)` from `moksy` on the server to read the shared settings and resolve the target.

## CLI

Moksy provides two main commands:

| Command          | Description                                       |
| ---------------- | ------------------------------------------------- |
| `moksy start`    | Start the mock API server                         |
| `moksy validate` | Validate an agreement without starting the server |

**Validate an agreement:**

```bash
npx moksy validate -a ./agreements/API_Agreement.docx
```

**Start with custom options:**

```bash
npx moksy start --port 4500 --host 127.0.0.1
```

Use `npx moksy start --help` for all available options.

## Configuration

Customize the mock server using `simulator.config.json`:

```json
{
  "host": "127.0.0.1",
  "port": 4500,
  "basePath": "/api/v1",
  "allowedOrigins": ["http://localhost:3000"],
  "agreementPath": "./agreements/API_Agreement.docx",
  "seed": 42,
  "responses": {
    "GET /products": 200,
    "POST /products": 201
  }
}
```

Only `agreementPath` is required. Other options are optional and use built-in defaults.

Relative file paths are resolved from the configuration file's location.

## API Agreement Templates

Moksy uses structured Word agreements to define endpoints, request fields, response schemas, and validation rules.

- [Blank API Agreement Template](./src/API_Agreement_Template.docx)
- [Completed Agreement Example](./templates/API_Agreement_Two_Examples.docx)

## AI-Powered Agreement Generation

Already have a Technical Design Document (TDD), Swagger/OpenAPI specification, API contract, or existing technical documentation?

Use your preferred AI assistant to convert it into a Moksy-compatible API Agreement without manually filling out the template.

### How It Works

1. Attach the official `API_Agreement_Template.docx`.
2. Attach your existing technical documentation.
3. Copy and paste the following prompt.
4. Download the generated `.docx` agreement.
5. Validate the agreement before running Moksy.

### Copy-Paste Prompt

```text
Convert my attached technical documentation into a complete,
executable Moksy API Agreement using the attached
API_Agreement_Template.docx as the base document.

Requirements:

- Read both documents thoroughly.
- Preserve every documented endpoint, HTTP method, path,
  request field, response field, data type, validation rule,
  authentication requirement, status code, error response,
  and nested data structure.
- Follow the template's exact structure, metadata labels,
  headings, table columns, styles, and supported syntax.
- Use consistent collections for related stateful endpoints.
- Preserve filtering, searching, and pagination behavior
  where supported.
- Define parent objects and arrays before their children.
- Ensure every endpoint declares a validation error response.
- Do not invent API contracts, silently modify requirements,
  or omit documented fields.
- Report unsupported features, missing information, and
  compatibility limitations in a separate report.
- Remove all unresolved template placeholders.
- Verify the generated agreement against every instruction
  in the official template.
- Run Moksy validation if available. Do not claim successful
  validation unless it was actually performed.

Return the completed agreement as a downloadable Microsoft
Word (.docx) file, not Markdown or plain text.
```

Always validate the generated agreement using `moksy validate` before starting the mock server.

## Limitations

Moksy is designed for local development and API testing.

- Only structured Moksy `.docx` agreements are supported.
- Mock collections and response overrides are stored in memory and reset on restart.
- Authentication is simulated without cryptographic credential verification.
- Persistent databases, WebSockets, GraphQL, and artificial latency are not supported.
- The dashboard is intended for local development, not production administration.

## License

ISC
