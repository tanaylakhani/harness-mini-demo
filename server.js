// Zero-dependency static server — serves public/index.html so an agent edit shows instantly.
const http = require("node:http")
const fs = require("node:fs")
const path = require("node:path")

const PORT = process.env.PORT || 3000

http
  .createServer((_req, res) => {
    fs.readFile(path.join(__dirname, "public", "index.html"), (err, data) => {
      if (err) {
        res.writeHead(500, { "content-type": "text/plain" })
        res.end("error reading page")
      } else {
        res.writeHead(200, { "content-type": "text/html" })
        res.end(data)
      }
    })
  })
  .listen(PORT, "0.0.0.0", () => console.log(`Server running on http://localhost:${PORT}`))
