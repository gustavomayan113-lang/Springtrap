const botaoSom = document.getElementById("som");
const audio = document.getElementById("audioAmbiente");

// Volume bem baixo
audio.volume = 0.15;

botaoSom.addEventListener("change", () => {

    if (botaoSom.checked) {

        audio.play();

    } else {

        audio.pause();
        audio.currentTime = 0;

    }

});