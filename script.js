document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("trial-form");
  const feedback = document.getElementById("form-feedback");

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault(); 

    const nome = document.getElementById("nome").value.trim();
    const contatto = document.getElementById("email").value.trim();
    const disciplina = document.getElementById("disciplina").value;
    const livello = document.getElementById("livello").value;

    
    if (nome === "" || contatto === "" || disciplina === "") {
      feedback.className = "form-feedback error";
      feedback.innerHTML = "<strong>Attenzione:</strong> compila tutti i campi obbligatori (*) prima di inviare la richiesta.";
      return;
    }

    
    feedback.className = "form-feedback success";
    feedback.innerHTML = `
      <strong>Richiesta inviata con successo, ${nome}!</strong><br>
      Abbiamo registrato la tua prenotazione per la lezione di prova di <strong>${disciplina}</strong> (livello: <em>${livello}</em>).<br>
      Ti ricontatteremo a breve su <strong>${contatto}</strong>.
    `;

    form.reset();
  });
  
  const cards = document.querySelectorAll(".cards-grid .card");

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const isAlreadyExpanded = card.classList.contains("expanded");

      
      cards.forEach((c) => {
        c.classList.remove("expanded");
        const hint = c.querySelector(".card-toggle-hint");
        if (hint) hint.textContent = "Clicca per orari e dettagli +";
      });

      
      if (!isAlreadyExpanded) {
        card.classList.add("expanded");
        const hint = card.querySelector(".card-toggle-hint");
        if (hint) hint.textContent = "Chiudi dettagli −";
      }
    });
  });
});