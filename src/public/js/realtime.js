const socket = io();

const listEl = document.getElementById("productList");
const createForm = document.getElementById("createForm");
const deleteForm = document.getElementById("deleteForm");
const createMsg = document.getElementById("createMsg");
const deleteMsg = document.getElementById("deleteMsg");

function render(products) {
  listEl.innerHTML = "";
  products.forEach(p => {
    const li = document.createElement("li");
    li.className = "card";
    li.innerHTML = `
      <div class="thumb">
        ${p.thumbnails && p.thumbnails[0]
          ? `<img src="${p.thumbnails[0]}" alt="${p.title}"/>`
          : `<div class="placeholder">IMG</div>`}
      </div>
      <div class="card-body">
        <div class="row between">
          <h4 class="h3">${p.title}</h4>
          <button class="icon danger" title="Eliminar producto" data-id="${p.id}">🗑️</button>
        </div>
        <p class="desc">${p.description || ""}</p>
        <div class="meta">
          <span class="badge">${p.category || "Periféricos"}</span>
          <span class="price">${new Intl.NumberFormat("es-AR",{style:"currency",currency:"ARS"}).format(p.price||0)}</span>
        </div>
        <div class="mini">ID: <code>${p.id}</code> • Stock: ${p.stock ?? 0}</div>
      </div>
    `;
    li.querySelector("button.icon")?.addEventListener("click", (e) => {
      const id = e.currentTarget.getAttribute("data-id");
      socket.emit("deleteProduct", id, (res) => {
        if (!res?.ok) {
          deleteMsg.textContent = res?.error || "Error al eliminar";
        } else {
          deleteMsg.textContent = "Producto eliminado ✔️";
          setTimeout(()=> deleteMsg.textContent="", 1800);
        }
      });
    });
    listEl.appendChild(li);
  });
}

socket.on("products", (items) => {
  render(items);
});

createForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(createForm);
  const payload = {
    title: data.get("title"),
    description: data.get("description"),
    code: data.get("code"),
    price: Number(data.get("price")),
    stock: Number(data.get("stock")),
    category: data.get("category") || "Periféricos",
    thumbnails: (data.get("thumbnails") || "").split(",").map(s => s.trim()).filter(Boolean)
  };
  socket.emit("newProduct", payload, (res) => {
    if (!res?.ok) {
      createMsg.textContent = res?.error || "Error al crear";
    } else {
      createMsg.textContent = "Producto creado ✔️";
      createForm.reset();
      setTimeout(()=> createMsg.textContent="", 1800);
    }
  });
});

deleteForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const id = new FormData(deleteForm).get("id");
  socket.emit("deleteProduct", id, (res) => {
    if (!res?.ok) {
      deleteMsg.textContent = res?.error || "Error al eliminar";
    } else {
      deleteMsg.textContent = "Producto eliminado ✔️";
      deleteForm.reset();
      setTimeout(()=> deleteMsg.textContent="", 1800);
    }
  });
});
