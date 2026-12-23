const fs = require("node:fs/promises")
const path = require("node:path")

const serveFile = (res, fileName, contentType) => {

    const dirName = path.dirname(__dirname)
    const filePath = path.join(dirName, "public", fileName)

    fs.readFile(filePath)
        .then(content => {
            res.setHeader("content-type", contentType)
            res.end(content)
        })
        .catch(error => {
            res.setHeader("content-type", "text/plain")

            if (error.code === "ENOENT") {
                res.statusCode = 404
                return res.end("404 Not Found")
            }

            res.statusCode = 500
            res.end("500 Internal Server Error")
        })
}

module.exports = {
    serveFile
}

/*
const fs = require("node:fs/promises")
const path = require("node:path")

const serveFile = async (res, fileName, contentType) => {

    try {
        const dirName = path.dirname(__dirname)
        const filePath = path.join(dirName, "public", fileName)

        const content = await fs.readFile(filePath)

        res.setHeader("content-type", contentType)
        res.end(content)

    } catch (error) {

        res.setHeader("content-type", "text/plain")

        if (error.code === "ENOENT") {
            res.statusCode = 404
            return res.end("404 Not Found")
        }

        res.statusCode = 500
        res.end("500 Internal Server Error")
    }
}

module.exports = {
    serveFile
}

*/
