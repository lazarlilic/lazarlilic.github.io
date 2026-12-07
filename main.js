document.addEventListener("DOMContentLoaded", () => {
    const menu = document.getElementById("menu");
    const overlay = document.querySelector("#overlay");
    const exit = document.getElementById("exit");
    const fullscreen = document.getElementById("fullscreen");
    const fullscreenImg = document.getElementById("fullscreen_img");

    menu.addEventListener("click", () => {
        overlay.classList.add("open");
    });

    exit.addEventListener("click", () => {
        overlay.classList.remove("open");
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) {
            overlay.classList.remove("open");
        }
    });

    fullscreenImg.addEventListener("click", (event) => {
        event.stopPropagation();
        fullscreenImg.classList.toggle("zoomed");
        
        if (fullscreenImg.classList.contains("zoomed")) {
            fullscreen.scrollTo({
                top: (fullscreenImg.offsetHeight - fullscreen.clientHeight) / 2,
                left: (fullscreenImg.offsetWidth - fullscreen.clientWidth) / 2,
                behavior: "smooth"
            });
        } else {
        }
    });
    
});

function openFullscreen(img) {
    const fullscreen = document.getElementById("fullscreen");
    const fullscreenImg = document.getElementById("fullscreen_img");

    fullscreenImg.src = img.src;
    fullscreenImg.classList.remove("zoomed");
    fullscreen.style.display = "flex";
    fullscreenImg.style.cursor = "zoom-in";
    document.body.classList.add("open");
    
}

function closeFullscreen(event) {
    if (
        event.target.id === "fullscreen" ||
        event.target.closest("#exit")
    ) {
        const fullscreen = document.getElementById("fullscreen");
        const fullscreenImg = document.getElementById("fullscreen_img");
        fullscreen.style.display = "none";
        fullscreenImg.classList.remove("zoomed");
        document.body.classList.remove("open");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const fullscreen = document.getElementById("fullscreen");
    const fullscreenImg = document.getElementById("fullscreen_img");
    if (!fullscreen || !fullscreenImg) return;

    fullscreenImg.draggable = false;

    let down = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let startLeft = 0;
    let startTop = 0;
    let suppressClickUntil = 0;

    fullscreen.addEventListener("pointerdown", (event) => {
        if (event.pointerType !== "mouse" || event.button !== 0) return;
        if (event.target.closest("#exit")) return;

        down = true;
        moved = false;
        startX = event.clientX;
        startY = event.clientY;
        startLeft = fullscreen.scrollLeft;
        startTop = fullscreen.scrollTop;
    });

    window.addEventListener("pointermove", (event) => {
        if (!down) return;

        const dx = event.clientX - startX;
        const dy = event.clientY - startY;

        if (!moved && Math.abs(dx) + Math.abs(dy) > 5) {
            moved = true;
            fullscreen.classList.add("dragging");
        }

        if (!moved) return;

        fullscreen.scrollLeft = startLeft - dx;
        fullscreen.scrollTop = startTop - dy;
    });

    function endDrag() {
        if (!down) return;

        down = false;
        fullscreen.classList.remove("dragging");

        if (moved) {
            suppressClickUntil = performance.now() + 300;
        }
    }

    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    window.addEventListener("blur", endDrag);

    document.addEventListener("click", (event) => {
        if (!fullscreen.contains(event.target)) return;
        if (performance.now() >= suppressClickUntil) return;

        event.preventDefault();
        event.stopImmediatePropagation();
    }, true);
});