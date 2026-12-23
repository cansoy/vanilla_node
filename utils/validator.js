function isNumber(value) {
    return typeof value === "number" && Number.isFinite(value)
}

function isString(value) {
    return typeof value === "string"
}

function isEmpty(value) {
    if (value === null || value === undefined) {
        return true
    }

    if (isString(value)) {
        return value.trim().length === 0
    }

    return false
}

module.exports = {
    isNumber,
    isString,
    isEmpty
}
