document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("trial-form");
  const feedback = document.getElementById("form-feedback");

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Evita il ricaricamento della pagina

    const nome = document.getElementById("nome").value.trim();
    const contatto = document.getElementById("email").value.trim();
    const disciplina = document.getElementById("disciplina").value;
    const livello = document.getElementById("livello").value;

    // Controllo campi obbligatori
    if (nome === "" || contatto === "" || disciplina === "") {
      feedback.className = "form-feedback error";
      feedback.innerHTML = "<strong>Attenzione:</strong> compila tutti i campi obbligatori (*) prima di inviare la richiesta.";
      return;
    }

    // Messaggio di conferma dinamico
    feedback.className = "form-feedback success";
    feedback.innerHTML = `
      <strong>Richiesta inviata con successo, ${nome}!</strong><br>
      Abbiamo registrato la tua prenotazione per la lezione di prova di <strong>${disciplina}</strong> (livello: <em>${livello}</em>).<br>
      Ti ricontatteremo a breve su <strong>${contatto}</strong>.
    `;

    form.reset();
  });
});