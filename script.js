let h1 = document.querySelector("h1");
window.addEventListener("keydown", function (dls) {
    if (dls.key === " ") {
        h1.textContent = "spc";
    } else {
        h1.textContent = dls.key;
    }
})