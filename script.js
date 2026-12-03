const game = document.getElementById("game");
const button = document.getElementById("start");
const result = document.getElementById("result");

let state = "idle";
let startTime;
let timer;

button.onclick = (e) => {
    e.stopPropagation();

    clearTimeout(timer);
    state = "wait";
    game.className = "game ready";
    button.style.display = "none";
    result.textContent = "-";

    timer = setTimeout(() => {
        state = "go";
        game.className = "game go";
        startTime = performance.now();
    }, Math.random() * 3000 + 1500);
};

game.onclick = () => {
    if (state === "wait") {
        clearTimeout(timer);
        state = "idle";
        game.className = "game";
        button.style.display = "inline-block";
        result.textContent = "Фальстарт!";
    } else if (state === "go") {
        const endTime = performance.now();
        state = "idle";
        game.className = "game";
        button.style.display = "inline-block";

        result.textContent = Math.round(endTime - startTime) + " мс";
    }
};
