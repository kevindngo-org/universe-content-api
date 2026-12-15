import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { loadHighlights, slugify } from "./highlights.mjs";

function send(res, status, body) {
    res.writeHead(status, {
        "Content-Type": "application/json; charset=utf-8",
        // Public, read-only content consumed by the static landing page on another origin.
        "Access-Control-Allow-Origin": "*",
    });
    res.end(JSON.stringify(body));
}

export function createApp({ data = loadHighlights() } = {}) {
    const topicsByName = new Map();
    for (const { topic: name } of data.highlights) {
        const key = name.toLowerCase();
        if (!topicsByName.has(key)) topicsByName.set(key, { name, slug: slugify(name), count: 0 });
        topicsByName.get(key).count++;
    }
    const topics = [...topicsByName.values()];

    return createServer((req, res) => {
        const url = new URL(req.url, "http://localhost");
        if (url.pathname === "/health") return send(res, 200, { ok: true });
        if (url.pathname === "/api/highlights") {
            const topic = url.searchParams.get("topic")?.toLowerCase();
            const highlights = topic === undefined ? data.highlights
                : data.highlights.filter((item) => item.topic.toLowerCase() === topic);
            return send(res, 200, { event: data.event, count: highlights.length, highlights });
        }
        if (url.pathname === "/api/topics") return send(res, 200, { topics });
        const match = url.pathname.match(/^\/api\/highlights\/([a-z0-9-]+)$/);
        if (match) {
            const item = data.highlights.find((highlight) => highlight.id === match[1]);
            return item ? send(res, 200, item) : send(res, 404, { error: "Highlight not found" });
        }
        send(res, 404, { error: "Not found" });
    });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const port = Number(process.env.PORT) || 3001;
    const host = process.env.HOST;
    createApp().listen({ port, host }, () => console.log(`universe-content-api listening on http://${host || "localhost"}:${port}`));
}
