const music = document.getElementById("music");

window.addEventListener("load", () => {
    music.volume = 0.5;

    music.play().catch(() => {
        console.log("Autoplay blocked by browser.");
    });

    document.addEventListener("click", () => {
        music.play();
    }, { once: true });
});