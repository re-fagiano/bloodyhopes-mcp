import assert from "node:assert/strict";
import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";

const client = new Client(
  { name: "bloodyhopes-official-sdk-smoke", version: "1.0.0" },
  { versionNegotiation: { mode: "auto", probe: { timeoutMs: 10_000, maxRetries: 0 } } },
);

try {
  await client.connect(new StreamableHTTPClientTransport(new URL("https://bloodyhopes.com/mcp")));
  assert.equal(client.getProtocolEra(), "modern");

  const tools = await client.listTools();
  assert.ok(tools.tools.length >= 9);
  assert.ok(tools.tools.some((tool) => tool.name === "read_song"));

  const result = await client.callTool({ name: "read_song", arguments: { song: "the-elephant" } });
  assert.equal(result.isError, false);
  assert.equal(result.structuredContent.song, "the-elephant");
  console.log(`Official MCP SDK connected in modern mode; ${tools.tools.length} tools and read_song verified.`);
} finally {
  await client.close();
}
