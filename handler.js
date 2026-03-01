const { users, categories, products } = require("./data");

module.exports.getProducts = (req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.write(JSON.stringify(products));
  res.end();
};

module.exports.getProductById = (req, res) => {
  const id = req.url.split("/")[3];
  const product = products.find((p) => p.id == id);

  if (product) {
    res.writeHead(200, { "content-type": "application/json" });
    res.write(JSON.stringify(product));
    return res.end();
  }

  res.writeHead(404, { "content-type": "application/json" });
  res.write(JSON.stringify({ message: "product not found" }));
  res.end();
};

module.exports.replaceProduct = (req, res) => {
  const id = req.url.split("/")[3];
  const index = products.findIndex((p) => p.id == id);

  if (index === -1) {
    res.writeHead(404, { "content-type": "application/json" });
    res.write(JSON.stringify({ message: "product not found" }));
    return res.end();
  }

  let body = "";
  req.on("data", (chunk) => {
    body += chunk;
  });

  req.on("end", () => {
    const newProduct = JSON.parse(body);
    newProduct.id = products[index].id;
    products[index] = newProduct;

    res.writeHead(200, { "content-type": "application/json" });
    res.write(
      JSON.stringify({ message: "product replaced", product: newProduct }),
    );
    res.end();
  });
};

module.exports.updateProduct = (req, res) => {
  const id = req.url.split("/")[3];
  const product = products.find((p) => p.id == id);

  if (!product) {
    res.writeHead(404, { "content-type": "application/json" });
    res.write(JSON.stringify({ message: "product not found" }));
    return res.end();
  }

  let body = "";
  req.on("data", (chunk) => {
    body += chunk;
  });

  req.on("end", () => {
    const updates = JSON.parse(body);
    Object.assign(product, updates);

    res.writeHead(200, { "content-type": "application/json" });
    res.write(JSON.stringify({ message: "product updated", product }));
    res.end();
  });
};

module.exports.deleteProduct = (req, res) => {
  const id = req.url.split("/")[3];
  const index = products.findIndex((p) => p.id == id);

  if (index === -1) {
    res.writeHead(404, { "content-type": "application/json" });
    res.write(JSON.stringify({ message: "product not found" }));
    return res.end();
  }

  const deleted = products.splice(index, 1);

  res.writeHead(200, { "content-type": "application/json" });
  res.write(
    JSON.stringify({ message: "product deleted", product: deleted[0] }),
  );
  res.end();
};

module.exports.getCategories = (req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.write(JSON.stringify(categories));
  res.end();
};

module.exports.addCategory = (req, res) => {
  let body = "";
  req.on("data", (chunk) => {
    body += chunk;
  });

  req.on("end", () => {
    const category = JSON.parse(body);
    categories.push(category);

    res.writeHead(201, { "content-type": "application/json" });
    res.write(JSON.stringify({ message: "category created", category }));
    res.end();
  });
};

module.exports.getUsers = (req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.write(JSON.stringify(users));
  res.end();
};

module.exports.getUserById = (req, res) => {
  const id = req.url.split("/")[3];
  const user = users.find((u) => u.id == id);

  if (user) {
    res.writeHead(200, { "content-type": "application/json" });
    res.write(JSON.stringify(user));
    return res.end();
  }

  res.writeHead(404, { "content-type": "application/json" });
  res.write(JSON.stringify({ message: "user not found" }));
  res.end();
};

module.exports.addUser = (req, res) => {
  let body = "";
  req.on("data", (chunk) => {
    body += chunk;
  });

  req.on("end", () => {
    const user = JSON.parse(body);
    users.push(user);

    res.writeHead(201, { "content-type": "application/json" });
    res.write(JSON.stringify({ message: "user created", user }));
    res.end();
  });
};

module.exports.updateUserPassword = (req, res) => {
  const id = req.url.split("/")[3];
  const user = users.find((u) => u.id == id);

  if (!user) {
    res.writeHead(404, { "content-type": "application/json" });
    res.write(JSON.stringify({ message: "user not found" }));
    return res.end();
  }

  let body = "";
  req.on("data", (chunk) => {
    body += chunk;
  });

  req.on("end", () => {
    const data = JSON.parse(body);
    user.password = data.password;

    res.writeHead(200, { "content-type": "application/json" });
    res.write(JSON.stringify({ message: "password updated", user }));
    res.end();
  });
};

module.exports.deleteUser = (req, res) => {
  const id = req.url.split("/")[3];
  const index = users.findIndex((u) => u.id == id);

  if (index === -1) {
    res.writeHead(404, { "content-type": "application/json" });
    res.write(JSON.stringify({ message: "user not found" }));
    return res.end();
  }

  const deleted = users.splice(index, 1);

  res.writeHead(200, { "content-type": "application/json" });
  res.write(JSON.stringify({ message: "user deleted", user: deleted[0] }));
  res.end();
};
