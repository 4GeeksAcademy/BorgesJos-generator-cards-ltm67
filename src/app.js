import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  generarCarta()
  document.querySelector("#generator-card").addEventListener("click", generarCarta)
};

function generarCarta(){
  let numbers = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
  let palos = ["♥", "♦", "♠", "♣"];
  let randomNumbers = numbers[Math.floor(Math.random() * numbers.length)]
  let indexPalos = palos[Math.floor(Math.random() * palos.length)]

  let palosup = document.querySelector("#palo1")
  let palosdown = document.querySelector("#palo2")
  let numbercenter = document.querySelector("#n1")

  if(indexPalos === "♥" || indexPalos === "♦"){
    palosup.style.color = "red";
    palosdown.style.color = "red";
    numbercenter.style.color = "red";
  }else{
    palosup.style.color = "black";
    palosdown.style.color = "black";
    numbercenter.style.color = "black";
  }

  palosup.innerHTML = indexPalos;
  palosdown.innerHTML = indexPalos;
  numbercenter.innerHTML = randomNumbers;

}



