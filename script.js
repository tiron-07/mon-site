// --------- Bouton prénom -----------
const inputPrenom = document.getElementById("prenom");
const bouton = document.getElementById("btnBonjour");
const resultat = document.getElementById("resultat");
const overlay67 = document.getElementById("overlay67");
const easterEgg = document.getElementById("easterEgg");
const overlayLink = document.getElementById("overlayLink");
const linkGifSrc = "Images/link.gif"; // ton GIF Link

bouton.addEventListener("click", () => {
    const prenom = inputPrenom.value;
    if (prenom === "") {
        resultat.textContent = "Entre un prénom.";
    } else {
        alert("Bienvenue sur ma page web " + prenom + " !");
    }
});

// --------- Compteur + Easter Egg GIF -----------
let count = 0;
const countDisplay = document.getElementById("count");

function checkEasterEgg() {
    if (count === 67) {
        overlay67.style.display = "flex";
        setTimeout(() => {
            overlay67.style.display = "none";
            count = 0;
            countDisplay.textContent = "0";
        }, 2500); // durée GIF
    }
}

document.getElementById("btnPlus").addEventListener("click", () => {
    count++;
    countDisplay.textContent = count;
    checkEasterEgg();
});

document.getElementById("btnMoins").addEventListener("click", () => {
    count--;
    if (count < 0) count = 0;
    countDisplay.textContent = count;
    checkEasterEgg();
});



// Ajoute ce listener pour le champ texte
const input = document.getElementById("nameInput");
const message = document.getElementById("message");

input.addEventListener("input", () => {
    const text = input.value.trim().toLowerCase();

    // Easter Egg Link
    if (text === "link") {
        overlayLink.innerHTML = ""; // vide overlay
        const img = document.createElement("img");
        img.src = linkGifSrc;
        img.style.maxWidth = "80%";
        img.style.maxHeight = "80%";
        img.style.borderRadius = "10px";
        overlayLink.appendChild(img);
        overlayLink.style.display = "flex";

        setTimeout(() => {
            overlayLink.style.display = "none";
        }, 1000);
    }

    // Message classique
    if (text.length < 3) {
        message.textContent = "Trop court";
    } else {
        message.textContent = "Bonjour " + input.value;
    }
});


const toggleThemeBtn = document.getElementById("toggleTheme");
const boo = document.getElementById("boo");

toggleThemeBtn.addEventListener("click", () => {
    const goingDark = !document.body.classList.contains("dark"); // vrai si on va passer en sombre
    document.body.classList.toggle("dark");

    if (goingDark) {  // Boo seulement quand on passe en sombre
        boo.style.display = 'block';
        boo.style.width = '150px';

        let posX = 0;
        let posY = 0;
        const frames = 60;
        const stepX = window.innerWidth / frames;
        const stepY = window.innerHeight / frames;
        let frame = 0;

        const interval = setInterval(() => {
            posX += stepX;
            posY += stepY;
            boo.style.left = posX + 'px';
            boo.style.top = posY + 'px';
            frame++;
            if (frame >= frames) {
                clearInterval(interval);
                boo.style.display = 'none';
            }
        }, 33);
    }
});
