let scrnOneInput = document.getElementById("scrnOneInput")
let scrnOneBtn = document.getElementById("scrnOneBtn")
let scrnOneError = document.getElementById("scrnOneError")

let scrnTwo = document.getElementById("scrnTwo")
let scrnTwoHead = document.getElementById("scrnTwoHead")
let scrnTwoInput = document.getElementById("scrnTwoInput")
let scrnTwoBtn = document.getElementById("scrnTwoBtn")
let scrnTwoError = document.getElementById("scrnTwoError")

let scrnThree = document.getElementById("scrnThree")
let scrnThreeHead = document.getElementById("scrnThreeHead")
let scrnThreeInput = document.getElementById("scrnThreeInput")
let scrnThreeBtn = document.getElementById("scrnThreeBtn")
let scrnThreeError = document.getElementById("scrnThreeError")

let scrnFour = document.getElementById("scrnFour")
let scrnFourHead = document.getElementById("scrnFourHead")
let scrnFourInput = document.getElementById("scrnFourInput")
let scrnFourBtn = document.getElementById("scrnFourBtn")
let scrnFourError = document.getElementById("scrnFourError")

let scrnFive = document.getElementById("scrnFive")
let scrnFiveHead = document.getElementById("scrnFiveHead")

scrnOneBtn.addEventListener("click", () => {
    if (scrnOneInput.value === "") {
        scrnOneError.style.display = "block"
    }
    else {
        scrnOne.style.display = "none"
        scrnTwo.style.display = "block"
        scrnTwoHead.innerText = `Player - 1 : ${scrnOneInput.value}`
    }
})

// ==========================================================

scrnTwoBtn.addEventListener("click", () => {
    if (scrnTwoInput.value === "") {
        scrnTwoError.style.display = "block"
    }
    else {
        scrnTwo.style.display = "none"
        scrnThree.style.display = "block"
    }
})

// ==========================================================

scrnThreeBtn.addEventListener("click", () => {
    if (scrnThreeInput.value === "") {
        scrnThreeError.style.display = "block"
    }
    else {
        scrnThree.style.display = "none"
        scrnFour.style.display = "block"
        scrnFourHead.innerText = `Player - 2 : ${scrnThreeInput.value}`
    }
})

// ==========================================================

scrnFourBtn.addEventListener("click", () => {
    if (scrnFourInput.value === "") {
        scrnFourError.style.display = "block"
    }
    else {
        scrnFour.style.display = "none"
        scrnFive.style.display = "block"

        if (scrnFourInput.value === scrnTwoInput.value) {
            scrnFive.style.display = "block"
            scrnFiveHead.innerText = "Player - 2 Won!"
        }
        else {
            scrnFiveHead.innerText = "Player - 1 Won!"
        }
    }
})

// ==========================================================