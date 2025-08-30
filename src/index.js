const path = require("path");
const express = require("express");
const { engine } = require("express-handlebars");
const http = require("http");
const { Server } = require("socket.io");

const viewsRouter = require("./routes/views.router");
const products = require("./products");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.engine("handlebars", engine({
  helpers: {
    money: (value) => new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" }).format(value || 0),
  }
}));
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "views"));

app.use("/public", express.static(path.join(__dirname, "public")));
app.use("/", viewsRouter);

io.on("connection", (socket) => {
  socket.emit("products", products.all());

  socket.on("newProduct", (payload, ack) => {
    try {
      if (!payload || !payload.title || !payload.price) {
        ack && ack({ ok: false, error: "Faltan campos obligatorios: título y precio." });
        return;
      }
      const added = products.add(payload);
      io.emit("products", products.all());
      ack && ack({ ok: true, data: added });
    } catch (err) {
      ack && ack({ ok: false, error: err.message });
    }
  });

  socket.on("deleteProduct", (id, ack) => {
    try {
      const removed = products.removeById(id);
      if (!removed) {
        ack && ack({ ok: false, error: "Producto no encontrado." });
        return;
      }
      io.emit("products", products.all());
      ack && ack({ ok: true });
    } catch (err) {
      ack && ack({ ok: false, error: err.message });
    }
  });
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});
