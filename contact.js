// Bouton "Copier" : caché tant que le JavaScript ne tourne pas.
const bouton = document.getElementById("copier");
const texte = document.getElementById("texte-copie");
const retour = document.getElementById("retour");
const adresse = document.getElementById("adresse").textContent;

bouton.hidden = false;
bouton.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(adresse);
        bouton.classList.add("ok");
        texte.textContent = "Copié";
        setTimeout(() => {
            bouton.classList.remove("ok");
            texte.textContent = "Copier";
        }, 2000);
    } catch {
        // Presse-papiers refusé : on sélectionne le texte pour un copier-coller manuel.
        window.getSelection().selectAllChildren(document.getElementById("adresse"));
        retour.textContent = "Adresse sélectionnée, faites Ctrl+C.";
    }
});
