function bigger() {
    document.getElementById("myText").style.fontSize = "24pt";
}

function changeStyle() {
    if (document.getElementById("fancy").checked) {
        document.getElementById("myText").style.fontWeight = "bold";
        document.getElementById("myText").style.color = "blue";
        document.getElementById("myText").style.textDecoration = "underline";
    } else {
        document.getElementById("myText").style.fontWeight = "normal";
        document.getElementById("myText").style.color = "black";
        document.getElementById("myText").style.textDecoration = "none";
    }
}

function moo() {
    var text = document.getElementById("myText");
    text.value = text.value.toUpperCase();
    var parts = text.value.split(".");
    text.value = parts.join("-Moo.");
}