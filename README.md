# universe-content-api

Read-only content API for the GitHub Universe '26 landing page in [kevindngo-org/virtual-universe-26](https://github.com/kevindngo-org/virtual-universe-26). It is the second repository in the multi-repo Copilot Project demo.

```sh
npm start   # http://localhost:3001 (set PORT to change; HOST=127.0.0.1 for loopback only)
npm test
```

| Endpoint | Returns |
| --- | --- |
| `GET /health` | `{ "ok": true }` |
| `GET /api/highlights` | All highlights as `{ event, count, highlights: [{ id, topic, title, summary, tryIt }] }`. |
| `GET /api/highlights?topic=agentic%20software%20development` | Same shape, filtered by an exact, case-insensitive topic name (not a slug). Unknown or empty names return `200` with `count: 0` and `highlights: []`. |
| `GET /api/highlights/:id` | One highlight, or `404` |
| `GET /api/topics` | `{ topics: [{ name, slug, count }] }` in first-appearance order. |

Demo run of show and reset instructions: [demo/DEMO.md](demo/DEMO.md).
