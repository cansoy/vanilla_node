const btnStart = document.getElementById("btnStart")
const btnReset = document.getElementById("btnReset")
const message = document.getElementById("message")

btnStart.addEventListener("click", () => {
    message.textContent = "Application started!"
})

btnReset.addEventListener("click", () => {
    message.textContent = "Ready to start!"
})
