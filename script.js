let defuser = document.getElementById("defuser");
let timer = document.getElementById("timer");

let intervalId = setInterval(function() {
    let currentValue = parseInt(timer.textContent);
    timer.textContent = currentValue - 1;

    if (parseInt(timer.textContent) === 0) {
        timer.textContent = "BOOM";
        clearInterval(intervalId);

    }
}, 1000);

defuser.addEventListener("keydown", function(event) {
    if (event.key === "enter" && defuser.value === "defuse") {
        timer.textContent = "You did it!";
        clearInterval(intervalId);
    }
});