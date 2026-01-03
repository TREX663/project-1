// Fake demo data used to populate statistics
const demoStats = {
  submissions: 245,
  accepted: 132,
  institutions: 37,
  countries: 18
};

console.log("JS file loaded successfully");

/**
 * getSelectedRoles
 * Retourne un tableau avec les types d’attestations cochés
 * (participants, communicants, comité, organisateurs).
 */
function getSelectedRoles() {
  const checkboxes = document.querySelectorAll(".role-checkbox");
  const selected = [];

  checkboxes.forEach((box) => {
    if (box.checked) {
      selected.push(box.value);
    }
  });

  return selected;
}

/**
 * generateCertificatesPreview
 * Affiche un message de prévisualisation en fonction
 * des types d’attestations sélectionnés.
 */
function generateCertificatesPreview() {
  console.log("Preview button clicked");
  const roles = getSelectedRoles();
  const statusEl = document.getElementById("certStatus");

  if (!roles.length) {
    statusEl.textContent =
      "Aucun type sélectionné. Veuillez cocher au moins une catégorie.";
    return;
  }

  let previewText = "Aperçu des attestations :\n";
  roles.forEach(role => {
    previewText += `\nAttestation pour ${role} :\n`;
    previewText += "Ceci certifie que [Nom] a participé en tant que " + role + ".\n";
  });

  statusEl.innerHTML = previewText.replace(/\n/g, '<br>');
}

/**
 * downloadCertificatesPDF
 * Simule le téléchargement des attestations en PDF.
 * Ici, on utilise simplement window.print() comme exemple.
 * (À remplacer plus tard par une vraie génération de PDF côté serveur ou jsPDF.)
 */
function downloadCertificatesPDF() {
  console.log("Download PDF button clicked");
  const roles = getSelectedRoles();
  const statusEl = document.getElementById("certStatus");

  if (!roles.length) {
    statusEl.textContent = "Aucun type sélectionné. Veuillez cocher au moins une catégorie.";
    return;
  }

  statusEl.textContent = "Génération du PDF en cours...";

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(20);
  doc.text("Attestations de Participation", 20, 30);

  doc.setFontSize(12);
  doc.text("Types sélectionnés :", 20, 50);
  roles.forEach((role, index) => {
    doc.text(`- ${role}`, 30, 60 + index * 10);
  });

  doc.text("Généré automatiquement le " + new Date().toLocaleDateString('fr-FR'), 20, 100);

  doc.save("attestations.pdf");

  statusEl.textContent = "PDF généré et téléchargé.";
}

/**
 * refreshStatistics
 * Met à jour les statistiques affichées à partir des données de démonstration.
 * Calcule le taux d’acceptation et met à jour le texte de statut.
 */
function refreshStatistics() {
  console.log("Refreshing statistics");
  const subEl = document.getElementById("statSubmissions");
  const accEl = document.getElementById("statAcceptance");
  const instEl = document.getElementById("statInstitutions");
  const countryEl = document.getElementById("statCountries");
  const statusEl = document.getElementById("statsStatus");

  const { submissions, accepted, institutions, countries } = demoStats;
  const acceptanceRate =
    submissions === 0 ? 0 : Math.round((accepted / submissions) * 100);

  subEl.textContent = submissions.toString();
  accEl.textContent = acceptanceRate + " %";
  instEl.textContent = institutions + " institutions";
  countryEl.textContent = countries + " pays";

  statusEl.textContent = "Statistiques actualisées à partir des données de démo.";
}

/**
 * attachEventHandlers
 * Connecte les boutons de l’interface aux fonctions ci‑dessus.
 */
function attachEventHandlers() {
  document
    .getElementById("btnPreviewCert")
    .addEventListener("click", generateCertificatesPreview);

  document
    .getElementById("btnDownloadPDF")
    .addEventListener("click", downloadCertificatesPDF);

  document
    .getElementById("btnRefreshStats")
    .addEventListener("click", refreshStatistics);
}

// Initialisation après chargement de la page
// Since script is at end of body, DOM is already loaded
console.log("DOM loaded, attaching event handlers");
attachEventHandlers();
refreshStatistics(); // remplir les stats dès l’ouverture
