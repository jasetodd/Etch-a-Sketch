let container = document.querySelector(".container");

function randomNum(max) {
  return Math.floor(Math.random() * max + 1);
}

function randomColour() {
  let r = randomNum(255);
  let g = randomNum(255);
  let b = randomNum(255);
  return `rgb(${r}, ${g}, ${b})`;
}

console.log(randomColour());
function etchASketch() {
  let num;
  while (true) {
    num = prompt("Number of rows?", 0);
    if (num <= 100) {
      break;
    }
    alert("No more than 100, please");
  }
  let size = 960 / num;
  let side = num * num;

  for (let i = 0; i < side; i++) {
    let divSquare = document.createElement("div");
    divSquare.className = "box";

    divSquare.style.width = `${size}px`;
    divSquare.style.height = `${size}px`;
    divSquare.style.opacity = 1;

    container.appendChild(divSquare);
    divSquare.addEventListener("mouseenter", () => {
      divSquare.style.backgroundColor = randomColour();
      if (divSquare.style.opacity > 0) {
        divSquare.style.opacity -= 0.1;
      }
    });
  }
}

let btn = document.querySelector(".btn");
btn.addEventListener("click", () => {
  while (container.firstChild) {
    container.removeChild(container.firstChild);
    console.log("working?");
  }
  etchASketch();
});

etchASketch();
