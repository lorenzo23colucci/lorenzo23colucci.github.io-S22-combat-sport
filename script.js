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
  // Espansione interattiva delle card delle discipline
  const cards = document.querySelectorAll(".cards-grid .card");

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const isAlreadyExpanded = card.classList.contains("expanded");

      // Chiude tutte le card aperte e ripristina il testo del suggerimento
      cards.forEach((c) => {
        c.classList.remove("expanded");
        const hint = c.querySelector(".card-toggle-hint");
        if (hint) hint.textContent = "Clicca per orari e dettagli +";
      });

      // Se la card cliccata non era aperta, la apre e aggiorna l'etichetta
      if (!isAlreadyExpanded) {
        card.classList.add("expanded");
        const hint = card.querySelector(".card-toggle-hint");
        if (hint) hint.textContent = "Chiudi dettagli −";
      }
    });
  });
});