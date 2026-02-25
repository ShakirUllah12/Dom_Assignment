let heading = document.getElementById("mainHeading")
heading.innerText = "Welcome to JavaScript DOM"

let changeTextBtn = document.getElementById("changeTextBtn")
let para1 = document.getElementById("para1")

changeTextBtn.onclick = function() {
    para1.innerText = "Paragraph text changed!"
}

let bgBtn = document.getElementById("bgBtn")

bgBtn.onclick = function() {
    document.body.style.backgroundColor = "lightblue"
}

let alertBtn = document.getElementById("alertBtn")

alertBtn.onclick = function() {
    alert("DOM is working!")
}

let updateBtn = document.getElementById("updateBtn")
let userInput = document.getElementById("userInput")
let outputPara = document.getElementById("outputPara")

updateBtn.onclick = function() {
    outputPara.innerText = userInput.value
}