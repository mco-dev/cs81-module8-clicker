const button = document.getElementById('aButton');
let counter = 0;
let divOutput = document.getElementById("divOutput");
divOutput.innerHTML = `counter = ${counter}`;
button.addEventListener("click", hasClicked)

function hasClicked(){
    counter++;
    divOutput.innerHTML = `counter = ${counter}`;
    if (counter == 10) {
        alert(`Hello World! Button was clicked ${counter} times.`);
    } else if (counter == 25) {
        alert(`Counter has reached: ${counter}`);
    } else if (counter == 50) {
        alert(`You have clicked the button ${counter} time. Time to reset to 0`)
        counter = 0;
        divOutput.innerHTML = `counter = ${counter}`;
    }
}