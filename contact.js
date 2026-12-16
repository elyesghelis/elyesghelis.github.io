// Bouton "Copier l'adresse" : caché tant que le JavaScript ne tourne pas.
const bouton = document.getElementById("copier");
const retour = document.getElementById("retour");
const adresse = document.getElementById("adresse").textContent;

bouton.hidden = false;
bouton.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(adresse);
        retour.textContent = "Adresse copiée.";
    } catch {
        // Presse-papiers refusé : on sélectionne le texte pour un copier-coller manuel.
        window.getSelection().selectAllChildren(document.getElementById("adresse"));
        retour.textContent = "Sélectionnée, faites Ctrl+C.";
    }
});
