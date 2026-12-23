const excel = require("../utils/excel")

const data = [
    [101, "Ahmet", 1500],
    [102, "Mehmet", 2500],
    [103, "Ahmet", 3000],
    [104, "Ali", 4000]
]

console.log(excel.getRow(data, 0))
console.log(excel.getColumn(data, 1))
console.log(excel.findRows(data, 1, "Ahmet"))
console.log(excel.sum(data, 2))
console.log(excel.unique(data, 1))
