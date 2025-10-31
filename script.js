document.addEventListener("DOMContentLoaded", () => {

    const options = [
        { text: "PREMIO SORPRESA", color: "#FF7F00", valid: true },
        { text: "GANAS UN DULCE", color: "#8A2BE2", valid: true },
        { text: "PERDISTE", color: "#36454F", valid: true },
        { text: "100% EN TU COMPRA", color: "#006400", valid: false },
        { text: "PREMIO SORPRESA", color: "#FF4500", valid: true },
        { text: "GANAS UN DULCE", color: "#4B0082", valid: true },
        { text: "PERDISTE", color: "#2F4F4F", valid: true },
        { text: "50% EN TU COMPRA", color: "#8B0000", valid: false }
    ];

    const validIndices = options
        .map((o, i) => ({ o, i }))
        .filter(x => x.o.valid)
        .map(x => x.i);

    const canvas = document.getElementById("wheel");
    const ctx = canvas.getContext("2d");
    const spinBtn = document.getElementById("spin-btn");
    const resultDiv = document.getElementById("final-result");

    const soundSpin = document.getElementById("sound-spin");
    const soundWin = document.getElementById("sound-win");

    const size = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--size"));
    const radius = size / 2;

    canvas.width = size;
    canvas.height = size;

    const total = options.length;
    const arc = (Math.PI * 2) / total;

    function drawWheel() {
        ctx.clearRect(0, 0, size, size);
        let start = 0;

        options.forEach(option => {
            const end = start + arc;

            ctx.beginPath();
            ctx.moveTo(radius, radius);
            ctx.arc(radius, radius, radius, start, end);
            ctx.fillStyle = option.color;
            ctx.fill();

            ctx.save();
            ctx.translate(radius, radius);
            ctx.rotate(start + arc / 2);

            ctx.font = "bold 20px Creepster";
            ctx.fillStyle = "white";
            ctx.textAlign = "center";

            ctx.fillText(option.text, radius - 110, 0);

            ctx.restore();

            start = end;
        });
    }

    drawWheel();

    function computeAngle(index) {
        const midAngle = (index * arc) + (arc / 2);
        return (midAngle * 180 / Math.PI) - 90 + 360 * 6;
    }

    let spinning = false;

    spinBtn.addEventListener("click", () => {
        if (spinning) return;
        spinning = true;

        soundSpin.currentTime = 0;
        soundSpin.play();

        resultDiv.textContent = "🎃 Girando...";
        resultDiv.style.opacity = 0.5;

        const winIndex = validIndices[Math.floor(Math.random() * validIndices.length)];
        const angle = computeAngle(winIndex);

        canvas.style.transition = "none";
        canvas.style.transform = "rotate(0deg)";

        setTimeout(() => {
            canvas.style.transition = "transform 5s cubic-bezier(.25,.1,.25,1)";
            canvas.style.transform = `rotate(-${angle}deg)`;
        }, 50);

        setTimeout(() => {
            soundWin.currentTime = 0;
            soundWin.play();

            resultDiv.textContent = "👻 ¡Ganaste: " + options[winIndex].text + "!";
            resultDiv.style.opacity = 1;

            spinning = false;
        }, 5200);
    });

});
