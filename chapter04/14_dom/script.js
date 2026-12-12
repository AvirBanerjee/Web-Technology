// alert("conneted")
const doc=document
let div=doc.querySelector("div")
let div_2=doc.querySelector(".second")
let div_all=doc.querySelectorAll("div")
div.innerText = "kuch bhi"

let h_5=doc.createElement("h5")
h_5.innerText="mein h5 hun"
div.appendChild(h_5)
console.log(div_all)