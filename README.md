# Mandify

Tienda en línea para vender productos de Dropi en Colombia, con pago contra entrega y lista para que una inteligencia artificial compre por ti.

Sitio: https://mandify.co (el acceso es por invitación)

## Video de la demo

[FALTA: enlace al video de la demo]

## El problema

Quien vende con Dropi desde su propia tienda hoy arma varias piezas por separado: la tienda, la conexión con Dropi, una app para confirmar los pedidos contra entrega y la revisión manual de los pedidos dudosos. En el pago contra entrega el comprador paga al recibir, así que un pedido falso o equivocado cuesta el flete de ida y vuelta, y el vendedor se entera cuando ya salió el paquete.

Además, cada vez más gente le pide a un asistente de IA (Claude, ChatGPT) que busque y compre por ella, y casi ninguna tienda en Colombia está preparada para eso.

## La solución

Mandify junta todo en un solo lugar:

- **Tienda conectada a Dropi.** El vendedor autoriza su cuenta desde Dropi y arma la tienda con el catálogo de Dropi.
- **Utilidad real antes de publicar.** Cada producto muestra costo, flete cotizado y utilidad.
- **Confirmación del comprador.** El comprador confirma su pedido desde el correo antes de que se despache.
- **Retención de pedidos con riesgo.** Los pedidos con señales de riesgo se retienen para que el vendedor decida, antes de llegar a Dropi.
- **Radar de costo y stock.** Avisa cuando un proveedor sube el costo o se agota.
- **Tienda para agentes de IA.** Cada tienda trae una página para agentes, una conexión MCP y un checkout compatible con UCP, para que un asistente pueda comprar completo.

## Capturas

[FALTA: capturas del panel (pedidos, productos, retenidos) en `docs/capturas/`]

## Cómo entrar como jurado

1. Entra a https://mandify.co y toca **¿Eres jurado? Entrar con tu código**.
2. Escribe el código de jurado que te entregó el equipo en el formulario de la entrega. El código no está en este repositorio.
3. Entras al panel de una tienda de demostración en modo solo lectura: puedes ver pedidos y productos con los datos personales de los compradores enmascarados. No puedes aprobar, rechazar ni despachar pedidos.
4. El código es de un solo uso y vence. Si ya se usó o venció, pide uno nuevo.

## Qué funciona hoy y qué es simulado

Funciona hoy:

- Alta de tiendas por invitación y conexión con una cuenta de Dropi.
- Importación de productos desde el catálogo de Dropi, con cálculo de utilidad.
- Confirmación del pedido por correo, retención por riesgo y envío del pedido a Dropi.
- Tienda pública con página para agentes de IA, conexión MCP y checkout UCP.
- Acceso de jurado de solo lectura.

Simulado o limitado en la demo:

- La tienda de demostración del jurado usa productos y pedidos de ejemplo. Ningún pedido de la demo se despacha a un comprador real.
- En la demo, el despacho a Dropi queda retenido: el dueño lo libera, el jurado solo mira.
- El ejemplo de `examples/agente-ia/` arma una consulta de lectura. Armar un pedido de prueba completo requiere datos de contacto y no está incluido.
- Mandify vende hoy solo productos de Dropi y cobra contra entrega.

## Stack

Cloudflare Workers, Cloudflare D1, TypeScript, MCP (Model Context Protocol), UCP y el MCP oficial de Dropi.

## Qué hay en este repositorio

| Carpeta | Contenido |
| --- | --- |
| `docs/arquitectura.md` | Diagrama de alto nivel del flujo de un pedido. |
| `examples/agente-ia/` | Cómo conectar Claude o ChatGPT al MCP público de una tienda y un script corto que lista productos. |

El código de la plataforma es propietario y no está en este repositorio.

## Licencia

Todos los derechos reservados, salvo `examples/`, que es MIT. Ver [LICENSE](LICENSE).
