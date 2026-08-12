const start = document.getElementById("start");


if (start) {
    start.addEventListener("click", () => {
        const text = document.getElementById("text");
        const input = document.getElementById("input");
        const result = document.getElementById("result");
        const timer = document.getElementById("timer");

        const stopwatch = setInterval(function() {
            timer++;
            
        }, 1000);
    });
}