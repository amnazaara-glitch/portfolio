const text = "Amna Zaara";
let i = 0;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("name").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 120);
    }
}

window.onload = typeWriter;