const http = require("node:http")
const fs = require("node:fs/promises")
const path = require("node:path")
const { serveFile } = require("./utils/serveFile")
const { getJsonData } = require("./ssr/jsonplaceholder")
const logger = require("./utils/logger")

const PORT = 3000

const server = http.createServer(async (req, res) => {
    //logger.info(`${req.method} ${req.url}`)
    //logger.info(`${req.headers}`)

    if (req.url === "/" && req.method === "GET") {
        serveFile(res, "index.html", "text/html")
    }
    else if (req.url === "/style.css" && req.method === "GET") {
        serveFile(res, "style.css", "text/css")
    }
    else if (req.url === "/app.js" && req.method === "GET") {
        serveFile(res, "app.js", "text/javascript")
    }
    else if (req.url.startsWith("/api/") && req.method === "GET") {
        try {
            const route = req.url.split("/")[2]
            const response = await getJsonData(route)
            const content = JSON.stringify(response)
            res.setHeader("content-type", "application/json")
            res.end(content)
        } catch (error) {
            logger.error(error.message)
            res.statusCode = 500
            res.end("Internal Server Error")
        }
        //PROMISE TYPE USING ASYNC FUCNTION//PROMISE TYPE USING ASYNC FUCNTION
        /*
        getJsonData(route)
            .then(data => {
                res.setHeader("content-type", "application/json")
                res.end(JSON.stringify(data))
            })
            .catch(error => {
                logger.error(error.message)
                res.statusCode = 500
                res.end("Internal Server Error")
            })
        */
        //PROMISE TYPE USING ASYNC FUCNTION//PROMISE TYPE USING ASYNC FUCNTION
    }
    else if ((req.url === "/users?" || req.url === "/todos?") && req.method === "GET") {
        try {
            const route = req.url.slice(1)
            const data = await getJsonData(route)

            const items = data.slice(0, 5).map(item => {
                const text = item.name || item.title
                const safeText = text
                    .replaceAll("&", "&amp;")
                    .replaceAll("<", "&lt;")
                    .replaceAll(">", "&gt;")

                return `<li>${safeText}</li>`
            }).join("")

            const filePath = path.join(__dirname, "public", "index.html")
            const html = await fs.readFile(filePath, "utf8")

            const content = html.replace("<!-- SSR_ITEMS -->", () => items)

            res.setHeader("content-type", "text/html; charset=utf-8")
            res.end(content)

        } catch (error) {
            logger.error(error.message)
            res.statusCode = 500
            res.end("Internal Server Error")
        }
    }
    else {
        serveFile(res, "missing.html", "text/html")
    }
})

server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
        logger.error(`Port ${PORT} is already in use`)
    } else {
        logger.error(error.message)
    }

    process.exitCode = 1
})

server.listen(PORT, () => {
    logger.info(`Server running on port ${PORT}`)
})
