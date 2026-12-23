// Private function
function log(level, message) {
    console.log(`[${level}] ${message}`)
}

// Public functions
function info(message) {
    log("INFO", message)
}

function warning(message) {
    log("WARNING", message)
}

function error(message) {
    log("ERROR", message)
}

module.exports = {
    info,
    warning,
    error
}
