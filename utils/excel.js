function getRow(data, rowIndex) {
    return data[rowIndex]
}

function getColumn(data, columnIndex) {
    return data.map(row => row[columnIndex])
}

function findRows(data, columnIndex, value) {
    return data.filter(row => row[columnIndex] === value)
}

function sum(data, columnIndex) {
    return getColumn(data, columnIndex)
        .reduce((total, value) => total + value, 0)
}

function unique(data, columnIndex) {
    return [...new Set(getColumn(data, columnIndex))]
}

module.exports = {
    getRow,
    getColumn,
    findRows,
    sum,
    unique
}
