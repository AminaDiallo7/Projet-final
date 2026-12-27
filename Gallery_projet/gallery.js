/* Name this external file gallery.js */

function upDate(previewPic) {
    console.log(previewPic);
    console.log(previewPic.alt);

    document.getElementById("image").textContent = previewPic.alt;

    document.getElementById("image").style.backgroundImage =
        "url('" + previewPic.src + "')";
}

function unDo() {
    document.getElementById("image").style.backgroundImage = "url('')";

    document.getElementById("image").textContent =
        "Hover over an image below to display here.";
}

/* Add tabindex when the page loads */
window.addEventListener("load", addTabFocus);

function addTabFocus() {
    console.log("Page loaded - addTabFocus called");

    var images = document.querySelectorAll(".preview");

    for (var i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
    }
}