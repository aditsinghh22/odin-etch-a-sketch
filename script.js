const containerDiv = document.getElementById("container");

const getUserInput = () => {
    let num = prompt("Enter the the size of grid you wanna create (1 - 100)");

    if (num === null) {
        alert("I guess you don't want to continue. Reload to try again");
        return;
    }

    num = parseInt(num);

    if (isNaN(num) || num < 1 || num > 100) {
        alert("Please enter a valid value");
        return getUserInput();
    }
    else {
        return num;
    }
}

const createGrid = (size) => {
    // Boom! cellSize is now calculated locally based on whatever 'size' is passed in
    let cellSize = 100 / size; 

    for (let i = 0; i < (size * size); i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");

        cell.style.height = `${cellSize}%`;
        cell.style.width = `${cellSize}%`;

        cell.addEventListener("mouseover", () => {
            let r = Math.floor(Math.random() * 256);
            let g = Math.floor(Math.random() * 256);
            let b = Math.floor(Math.random() * 256);

            cell.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
        });

        containerDiv.append(cell);
    }
}

// Set up the container styles globally
// Handled in style.css for #container

// Initial page load trigger
const initialGridSize = getUserInput();

if (initialGridSize) {
    createGrid(initialGridSize);
}

// --- BUTTON LOGIC ---

// Erase logic
const erase = (array) => {
    array.forEach((singleCell) => {
        singleCell.style.backgroundColor = "white";
    })
}

const eraseButton = document.querySelector(".erase-button");

eraseButton.addEventListener("click", () => {
    const freshCells = document.querySelectorAll(".cell");
    erase(freshCells);
});

// Clear / New Grid logic
const clearButton = document.querySelector(".clear-button");

clearButton.addEventListener("click", () => {
    let number = getUserInput();
    
    if(number){
        containerDiv.innerHTML = "";
        createGrid(number);
    }
});