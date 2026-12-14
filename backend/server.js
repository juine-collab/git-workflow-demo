const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });

  if (req.url === "/api/hello") {
    res.end(JSON.stringify({ message: "Hello from backend" }));
  } else {
    res.end(JSON.stringify({ status: "Server is running" }));
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});