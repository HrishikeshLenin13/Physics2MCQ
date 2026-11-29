import { test } from "node:test";
import assert from "node:assert/strict";
import { leaderboardRequest } from "../src/lib/leaderboard-client.ts";

const fallback = "The shared leaderboard is temporarily unavailable.";
const respond = (t, response) => t.mock.method(globalThis, "fetch", async () => response);

test("a non-JSON outage page produces a readable error", async (t) => {
  respond(t, new Response("<h1>Bad Gateway</h1>", { status: 502 }));
  await assert.rejects(leaderboardRequest({ action: "list" }), { message: fallback });
});

test("an upstream HTML page with a success status also produces a readable error", async (t) => {
  respond(t, new Response("<h1>Proxy</h1>", { status: 200 }));
  await assert.rejects(leaderboardRequest({ action: "list" }), { message: fallback });
});

test("empty or unusable JSON error details fall back to a readable error", async (t) => {
  const fetch = respond(t, Response.json(null, { status: 429 }));
  for (const value of [null, { error: {} }, { error: "  " }]) {
    fetch.mock.mockImplementationOnce(async () => Response.json(value, { status: 429 }));
    await assert.rejects(leaderboardRequest({ action: "list" }), { message: fallback });
  }
});

test("preserves server error details and successful JSON", async (t) => {
  const payload = { entries: [] };
  const fetch = respond(t, Response.json(payload));
  fetch.mock.mockImplementationOnce(async () =>
    Response.json({ error: "Choose a display name." }, { status: 400 }),
  );
  await assert.rejects(leaderboardRequest({ action: "start" }), {
    message: "Choose a display name.",
  });
  assert.deepEqual(await leaderboardRequest({ action: "list" }), payload);
});
