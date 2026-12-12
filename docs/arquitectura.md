# Arquitectura

Así viaja un pedido, de la compra a Dropi. El comprador puede ser una persona en la tienda o un asistente de IA.

```mermaid
flowchart LR
    A[Comprador en la tienda] --> C[Pedido]
    B[Asistente de IA por MCP o UCP] --> C
    C --> D[Verificación por correo]
    D --> E[Revisión de riesgo]
    E -->|Sin señales| F[Envío a Dropi]
    E -->|Con señales| G[Retenido: decide el vendedor]
    G -->|Aprueba| F
    F --> H[Guía de envío y entrega contra pago]
```
