// Envoi du formulaire de contact via Web3Forms (service gratuit, sans serveur).
// La clé d'accès se met dans le champ caché "access_key" de chaque page HTML.
document.querySelectorAll("form.formulaire").forEach((form) => {
  const etat = form.querySelector(".formulaire-etat");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fr = document.documentElement.lang === "fr";
    etat.textContent = fr ? "Envoi en cours…" : "Sending…";
    try {
      const rep = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const json = await rep.json();
      if (!rep.ok || !json.success) throw new Error(json.message);
      form.reset();
      etat.textContent = fr ? "Merci pour votre message ! Nous vous répondrons très vite." : "Thank you for your message! We will get back to you soon.";
    } catch (err) {
      etat.textContent = fr ? "L'envoi a échoué. Réessayez dans un instant." : "Sending failed. Please try again in a moment.";
    }
  });
});
