// Lista productos de una tienda Mandify por su MCP público (sin llaves ni cuenta).
// Uso: npx tsx list-products.ts [consulta]
// Cambia MCP_URL por el /mcp de la tienda que quieras consultar.
const MCP_URL = process.env.MCP_URL ?? "https://www.compraloco.com.co/mcp"
const query = process.argv[2] ?? ""

async function main(): Promise<void> {
  const res = await fetch(MCP_URL, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: "search_catalog", arguments: { query, limit: 5 } },
    }),
  })
  if (!res.ok) throw new Error(`El MCP respondió ${res.status}`)

  const payload = (await res.json()) as { result?: { content?: { text?: string }[] } }
  const text = payload.result?.content?.[0]?.text ?? "{}"
  const { products = [] } = JSON.parse(text) as { products?: { title: string; url: string }[] }

  for (const p of products) console.log(`${p.title}\n  ${p.url}`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
