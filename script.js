function calculate(){

let exp = document.getElementById("display").value

document.getElementById("display").value = eval(exp)

}

function add(v){

document.getElementById("display").value += v

}

function clearDisplay(){

document.getElementById("display").value = ""

}

function percentage(){

let value = document.getElementById("value").value
let percent = document.getElementById("percent").value

let result = (value*percent)/100

document.getElementById("result").innerText = result

}

function quadratic(){

let a = document.getElementById("a").value
let b = document.getElementById("b").value
let c = document.getElementById("c").value

let d = b*b - 4*a*c

let r1 = (-b + Math.sqrt(d))/(2*a)
let r2 = (-b - Math.sqrt(d))/(2*a)

document.getElementById("result").innerText =
"Roots: "+r1+" , "+r2

}

function searchTools(){

let input = document.getElementById("search").value.toLowerCase()

let cards = document.querySelectorAll(".card")

cards.forEach(card => {

if(card.innerText.toLowerCase().includes(input))
card.style.display="block"
else
card.style.display="none"

})

}
