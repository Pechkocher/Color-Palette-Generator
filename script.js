const generateBtn = document.getElementById("generate-btn");
const paletteContainer = document.querySelector(".palette-container");



// Event-Listener
generateBtn.addEventListener("click", generatePalette)

paletteContainer.addEventListener("click", function(e) {
    if(e.target.classList.contains("copy-btn")) {
        const hexValue = e.target.previousElementSibling.textContent

        navigator.clipboard.writeText(hexValue)
        .then(() => showCopySuccess(e.target))
        //.catch((err) => alert(err))
        .catch((err) => console.log(err))
    }

    else if (e.target.classList.contains("color")) {
        const hexValue = e.target.nextElementSibling.querySelector(".hex-value").textContent;

        navigator.clipboard.writeText(hexValue)
        .then(() => showCopySuccess(e.target.nextElementSibling.querySelector(".copy-btn")))
        //.catch((err) => alert(err))
        .catch((err) => console.log(err))
    }
});

// Funktionen, Methoden
function showCopySuccess(element){
    element.classList.remove("far", "fa-copy");
    element.classList.add("fas","fa-check");
    // ändert das copy Symbol zu einem Haken

    element.style.color = "#48bb78";
    // Haken dann in grün
    

    // nach 1,5 Sekunden soll der Haken wieder gegen das copy Symbol zurückgetauscht werden
    setTimeout(() => {
        element.classList.remove("fas","fa-check");
        element.classList.add("far", "fa-copy");
        element.style.color = "";
    },1500);
}


function generatePalette() {
    const colors = []
    // erstellt leeres Array

    // Schleife durchläuft 5 mal und fügt jeweils eine Hex-Farbe dem Array hinzu
    for(let i=0; i<5; i++) {
        colors.push(generateRandomColor())
    }
    // console.log(colors)

    updatePaletteDisplay(colors)
    // coolors Array wird zur Anzeigefunktion übergeben
}

function generateRandomColor() {
    const letters = "0123456789ABCDEF"
    let color = "#"

    for (let i=0; i<6; i++){
        color += letters[Math.floor(Math.random() * 16)];
        // Math.random erstellt Zufallszahl zwischen 0 und 1 (z.B. 0.5643)
        // * 16 vergrößert den Bereich auf 0 bis 15 (z.B. 15.5643)
        // Math.floor rundet dann jeweils AB; Math.round würde unter Umständen AUFrunden (z.B. 15)
    }
    return color
}

function updatePaletteDisplay(colors) {
    const colorBoxes = document.querySelectorAll(".color-box")
    // selektiert alle Boxen der Klasse color-box

    colorBoxes.forEach((box,index) => {
        const color = colors[index]
        const colorDiv = box.querySelector(".color")
        const hexValue = box.querySelector(".hex-value")

        colorDiv.style.backgroundColor = color;
        hexValue.textContent = color;
    })
}

// generatePalette()
// Deaktiviert - sorgt es für die blauen Default Farben beim Start
// aktiviere die Funktion, wenn du gleich zu Beginn Random Farben haben willst



