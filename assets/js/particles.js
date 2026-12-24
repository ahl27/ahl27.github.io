(function () {
    var particles = document.getElementById("particles");
    if (!particles) return;

    function buildParticles() {
        var w = document.documentElement.clientWidth;
        var h = document.documentElement.clientHeight;
        var np = Math.floor(w / 29);
        var frag = document.createDocumentFragment();

        for (var i = 0; i < np; i++) {
            var rndw = Math.floor(Math.random() * w);
            var rndh = Math.floor(Math.random() * h);
            var size = Math.floor(Math.random() * 8) + 8;
            var opacity = (Math.random() * 0.45 + 0.4).toFixed(2);
            var duration = Math.floor(Math.random() * 12) + 8;
            var delay = -(Math.random() * duration).toFixed(2);

            var div = document.createElement("div");
            div.className = "particle";
            div.style.left = rndw + "px";
            div.style.top = rndh + "px";
            div.style.width = size + "px";
            div.style.height = size + "px";
            div.style.setProperty("--p-opacity", opacity);
            div.style.animation = "move " + duration + "s ease-in " + delay + "s infinite";
            frag.appendChild(div);
        }

        particles.textContent = "";
        particles.appendChild(frag);
    }

    var resizeTimer = null;
    window.addEventListener("resize", function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(buildParticles, 150);
    });

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", buildParticles);
    } else {
        buildParticles();
    }
})();
