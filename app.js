const http = require("http");
const routes = require("./router");

const server = http.createServer(routes);
server.listen(3000, () => {
  console.log("server is running on port 3000....");
});
