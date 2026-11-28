
let display = document.querySelector("#display")
let incrementBtn = document.querySelector("#increment")
let decrementBtn = document.querySelector("#decrement")
let resetBtn = document.querySelector("#reset")

let count = 0;

function increment() {
    count++
    display.innerText = count
}
incrementBtn.addEventListener("click", increment)

function decrement() {
    if (count > 0) {
        count--
        display.innerText = count
    }
}
decrementBtn.addEventListener("click", decrement)

function reset() {
    count = 0
    display.innerText = count
}
resetBtn.addEventListener("click", reset)
