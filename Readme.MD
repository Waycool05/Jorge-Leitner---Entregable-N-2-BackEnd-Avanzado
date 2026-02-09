# Entregable Nº2 - Backend Avanzado

## Importante
**Las dependencias no están instaladas, correr el siguiente comando:**
```bash
npm install
```

## Inicializar el servidor
```bash
npm start
```

## Postman
Importar el archivo: `Entregable Nº2 Backend Avanzado.postman_collection.json` para las pruebas en Postman.

## Vistas Web
- **Home:** `http://localhost:8080/`
- **Productos en Tiempo Real:** `http://localhost:8080/realtimeproducts`

## Endpoints API

| Uso | Método | Endpoint | Descripción |
|-----|--------|----------|-------------|
| Productos | GET | `/api/products` | Listar todos los productos |
| Productos | GET | `/api/products/:pid` | Obtener producto por ID |
| Productos | POST | `/api/products` | Crear nuevo producto |
| Productos | PUT | `/api/products/:pid` | Actualizar producto |
| Productos | DELETE | `/api/products/:pid` | Eliminar producto |
| Carrito | POST | `/api/carts` | Crear nuevo carrito |
| Carrito | GET | `/api/carts` | Ver todos los carritos por ID |
| Carrito | GET | `/api/carts/:cid` | Obtener carrito por ID |
| Carrito | POST | `/api/carts/:cid/product/:pid` | Agregar producto a carrito |

## Header Requerido
Para la correcta correlación de información, en los métodos **POST** y **PUT** agregar el header:
```
Content-Type: application/json
```

## Notas
- Los IDs de los productos y los carritos se generan automáticamente.
- Las vistas web se actualizan en tiempo real mediante WebSockets.

## Detalles Técnicos Agregados
- **Sincronización:** Se implementó un patrón **Singleton** (instancia única)para el manejo de productos. Esto garantiza que tanto las peticiones **HTTP** (Postman) como las conexiones **WebSocket** (Vistas en tiempo real) trabajen sobre la misma instancia de datos en memoria.
- **Validaciones:**
  - El campo `stock` ACEPTA el valor `0` (sin stock).
  - El campo `status` es obligatorio y se establece automáticamente en `true` al crear productos desde la vista web.

- Estas validaciones se agregaron luego de intensivas pruebas con Postman y las vistas web.
