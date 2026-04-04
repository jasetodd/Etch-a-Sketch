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

    container.appendChild(divSquare);
    divSquare.addEventListener("mouseenter", () => {
      divSquare.style.backgroundColor = randomColour();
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

// 1. max input at 100
// 2. change container space to remain the same.
// 3. change so resize squares, not container
