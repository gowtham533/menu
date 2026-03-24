

const api = {
  // ── Menu APIs ──────────────────────────────────────────────────────────────
  getAllMenus: () =>
    fetch(`${BASE}/menus/all`).then(r => r.json()),

  getMenu: (id) =>
    fetch(`${BASE}/menus/${id}`).then(r => r.json()),

  createMenu: (body) =>
    fetch(`${BASE}/menus/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then(r => r.json()),

  updateMenu: (id, body) =>
    fetch(`${BASE}/menus/${id}/edit`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then(r => r.json()),

  deleteMenu: (id) =>
    fetch(`${BASE}/menus/${id}`, { method: "DELETE" }).then(r => r.json()),

  // ── Item APIs ──────────────────────────────────────────────────────────────
  getAllItems: () =>
    fetch(`${BASE}/items/all`).then(r => r.json()),

  getItem: (id) =>
    fetch(`${BASE}/items/${id}`).then(r => r.json()),

  createItem: (body) =>
    fetch(`${BASE}/items/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then(r => r.json()),

  updateItem: (id, body) =>
    fetch(`${BASE}/items/${id}/edit`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then(r => r.json()),

  deleteItem: (id) =>
    fetch(`${BASE}/items/${id}`, { method: "DELETE" }).then(r => r.json()),
};

export default api;