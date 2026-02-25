let clickBtn = document.getElementById("clickBtn")

clickBtn.addEventListener("click", function() {
    alert("Button Clicked Successfully")
})


let changeTextBtn = document.getElementById("changeTextBtn")
let textPara = document.getElementById("textPara")

changeTextBtn.addEventListener("click", function() {
    textPara.innerText = "Text Updated Successfully"
})


let bgBtn = document.getElementById("bgBtn")

bgBtn.addEventListener("click", function() {
    document.body.style.backgroundColor = "lightgreen"
})


let liveInput = document.getElementById("liveInput")
let liveOutput = document.getElementById("liveOutput")

liveInput.addEventListener("input", function() {
    liveOutput.innerText = liveInput.value
})


let box = document.getElementById("box")

box.addEventListener("mouseenter", function() {
    box.style.backgroundColor = "blue"
})

box.addEventListener("mouseleave", function() {
    box.style.backgroundColor = "gray"
})


let doubleClickBtn = document.getElementById("doubleClickBtn")

doubleClickBtn.addEventListener("dblclick", function() {
    alert("Double Click Detected")
})