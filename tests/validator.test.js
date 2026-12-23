const validator = require("../utils/validator")

console.log(validator.isNumber(100))
console.log(validator.isNumber("100"))

console.log(validator.isString("Cansoy"))
console.log(validator.isString(100))

console.log(validator.isEmpty(""))
console.log(validator.isEmpty("   "))
console.log(validator.isEmpty(null))
console.log(validator.isEmpty("Cansoy"))
