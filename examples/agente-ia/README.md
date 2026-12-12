# Conectar un asistente de IA a una tienda

Cada tienda Mandify publica un servidor MCP en `https://<tienda>/mcp`. Es público: no pide llaves para buscar productos.

## Claude

En Claude, ve a Configuración, Conectores, **Agregar conector personalizado** y pega la dirección del MCP de la tienda:

```
https://www.compraloco.com.co/mcp
```

Luego pídele: "Busca pijamas en esta tienda".

## ChatGPT

En ChatGPT, activa el modo de desarrollador, agrega un conector con la misma dirección y pídele lo mismo.

## Configuración de cliente MCP

Para clientes que leen un archivo de configuración (ver `mcp.json`):

```json
{
  "mcpServers": {
    "tienda-demo": { "url": "https://www.compraloco.com.co/mcp" }
  }
}
```

## Script

`list-products.ts` llama a la herramienta `search_catalog` y lista cinco productos:

```
npx tsx list-products.ts pijama
```

La dirección se cambia con la variable `MCP_URL`. La tienda de ejemplo es la tienda pública de CompraLoco; la que muestre el jurado tendrá su propia dirección.
