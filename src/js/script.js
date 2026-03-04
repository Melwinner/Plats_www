document.addEventListener("DOMContentLoaded", function () {

    let scale = 1;
    const mapImage = document.getElementById("mapImage");

    window.zoomIn = function () {
        scale += 0.1;
        mapImage.style.transform = "scale(" + scale + ")";
    };

    window.zoomOut = function () {
        if (scale > 0.5) {
            scale -= 0.1;
            mapImage.style.transform = "scale(" + scale + ")";
        }
    };

});
