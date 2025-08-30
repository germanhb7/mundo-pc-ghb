# Mundo PC GHB · Entrega N°2

Este proyecto es mi entrega para la segunda parte del curso.  
Está hecho con **Express**, **Handlebars** y **Socket.io** para tener productos en tiempo real.

## Cómo correrlo
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Levantar el servidor:
   ```bash
   npm run dev
   ```
3. Abrir en el navegador: [http://localhost:8080](http://localhost:8080)

## Funcionalidades
- Vista **Home** (`/`) que muestra los productos cargados hasta el momento.
- Vista **Tiempo real** (`/realtimeproducts`) donde puedo crear o eliminar productos y la lista se actualiza al instante gracias a websockets.

## Datos iniciales
Los productos que arranca son periféricos de PC, y las imágenes quedaron vacías (`thumbnails: [""]`) porque no las estoy usando en esta entrega.

---
Hecho por Germán Barreto (GHB) ✨
