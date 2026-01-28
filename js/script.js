let scrnOneInput = document.getElementById("scrnOneInput")
let scrnOneBtn = document.getElementById("scrnOneBtn")
let scrnOneError = document.getElementById("scrnOneError")
let scrnTwo = document.getElementById("scrnTwo")
let scrnTwoHead = document.getElementById("scrnTwoHead")
let scrnTwoInput = document.getElementById("scrnTwoInput")
let scrnTwoBtn = document.getElementById("scrnTwoBtn")
let scrnTwoError = document.getElementById("scrnTwoError")

scrnOneBtn.addEventListener("click", ()=>{
    if(scrnOneInput.value === ""){
        scrnOneError.style.display = "block"
    }
    else{
        scrnOne.style.display = "none"
        scrnTwo.style.display = "block"
        scrnTwoHead.innerText = `Player - 1 : ${scrnOneInput.value}`
    }
})

// ==========================================================

scrnTwoBtn.addEventListener("click", ()=>{
    if(scrnTwoInput.value === ""){
        scrnTwoError.style.display = "block"
    }
})