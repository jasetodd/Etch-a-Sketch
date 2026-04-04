let container = document.querySelector(".container");

function etchASketch() {
  let num = prompt("Number of rows?", 0);
  let side = num * 16;
  for (let i = 0; i < side; i++) {
    let divSquare = document.createElement("div");
    divSquare.className = "box";
    container.appendChild(divSquare);
    divSquare.addEventListener("mouseenter", () => {
      divSquare.style.backgroundColor = "red";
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

// change to num of square on side, rather than total squares
// make it so all squares fit inside the container? flex shrink!?
