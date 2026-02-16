let counter = 0;

// Update counter display
function updateCounter() {
    document.getElementById("counter").textContent = counter;
}

// Increase counter
function tickUp() {
    counter++;
    updateCounter();
}

// Decrease counter
function tickDown() {
    counter--;
    updateCounter();
}

// Simple For Loop
function runForLoop() {
    let result = "";

    for (let i = 0; i <= counter; i++) {
        result += i + " ";
    }

    document.getElementById("forLoopResult").textContent = result.trim();
}

// Repetition with Condition (Odd Numbers)
function showOddNumbers() {
    let result = "";

    for (let i = 1; i <= counter; i++) {
        if (i % 2 !== 0) {
            result += i + " ";
        }
    }

    document.getElementById("oddNumberResult").textContent = result.trim();
}

// Arrays - Reverse multiples of 5
function addMultiplesToArray() {
    let arr = [];

    if (counter >= 5) {
        for (let i = 5; i <= counter; i += 5) {
            arr.push(i);
        }

        arr.reverse();
    }

    console.log(arr);
}

// Print Car Object from Form
function printCarObject() {
    let car = {
        cType: document.getElementById("carType").value,
        cMPG: document.getElementById("carMPG").value,
        cColor: document.getElementById("carColor").value
    };

    console.log(car);
}

// Load Car Objects into Form
function loadCar(num) {
    let car;

    if (num === 1) {
        car = carObject1;
    } else if (num === 2) {
        car = carObject2;
    } else if (num === 3) {
        car = carObject3;
    }

    document.getElementById("carType").value = car.cType;
    document.getElementById("carMPG").value = car.cMPG;
    document.getElementById("carColor").value = car.cColor;
}

// Change Paragraph Color
function changeColor(num) {
    let paragraph = document.getElementById("styleParagraph");

    if (num === 1) {
        paragraph.style.color = "red";
    } else if (num === 2) {
        paragraph.style.color = "green";
    } else if (num === 3) {
        paragraph.style.color = "blue";
    }
}
