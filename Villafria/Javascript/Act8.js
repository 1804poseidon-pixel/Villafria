function getInnerText() {
    const text = document.getElementById("example").innerText;
    document.getElementById("output").innerHTML = "<b>innerText:</b> " + text;
}

function getInnerHTML() {
    const text = document.getElementById("example").innerHTML;
    document.getElementById("output").innerHTML = "<b>innerHTML:</b> " + text;
}

function getTextContent() {
    const text = document.getElementById("example").textContent;
    document.getElementById("output").innerHTML = "<b>textContent:</b> " + text;
}