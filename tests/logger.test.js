const logger = require("../utils/logger")

logger.info("Application started")
logger.warning("Connection is slow")
logger.error("Connection failed")

console.log(typeof logger.log)  // Private
console.log(typeof logger.info) //Public
