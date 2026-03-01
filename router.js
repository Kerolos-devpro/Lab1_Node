const {
  welcome,
  getProducts,
  getProductById,
  replaceProduct,
  updateProduct,
  deleteProduct,
  getCategories,
  addCategory,
  getUsers,
  getUserById,
  addUser,
  updateUserPassword,
  deleteUser,
} = require("./handler");

module.exports = (req, res) => {
  if (req.method === "GET" && req.url === "/") {
    return welcome(req, res);
  }

  if (req.method === "GET" && req.url === "/api/products") {
    return getProducts(req, res);
  }

  if (req.method === "GET" && req.url.startsWith("/api/products/")) {
    return getProductById(req, res);
  }

  if (req.method === "PUT" && req.url.startsWith("/api/products/")) {
    return replaceProduct(req, res);
  }

  if (req.method === "PATCH" && req.url.startsWith("/api/products/")) {
    return updateProduct(req, res);
  }

  if (req.method === "DELETE" && req.url.startsWith("/api/products/")) {
    return deleteProduct(req, res);
  }

  if (req.method === "GET" && req.url === "/api/categories") {
    return getCategories(req, res);
  }

  if (req.method === "POST" && req.url === "/api/categories") {
    return addCategory(req, res);
  }

  if (req.method === "GET" && req.url === "/api/users") {
    return getUsers(req, res);
  }

  if (req.method === "GET" && req.url.startsWith("/api/users/")) {
    return getUserById(req, res);
  }

  if (req.method === "POST" && req.url === "/api/users") {
    return addUser(req, res);
  }

  if (req.method === "PATCH" && req.url.startsWith("/api/users/")) {
    return updateUserPassword(req, res);
  }

  if (req.method === "DELETE" && req.url.startsWith("/api/users/")) {
    return deleteUser(req, res);
  }

  res.writeHead(404, { "content-type": "application/json" });
  res.write(JSON.stringify({ message: "route not found" }));
  res.end();
};
