function verifier(champ, message) {
  const erreur = document.querySelector(`#err-${champ.id}`);
  if (erreur) {
    erreur.textContent = message;
  }
  champ.setAttribute("aria-invalid", message ? "true" : "false");
  return message === "";
}

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validerNom(champ) {
  const valide = champ.value.trim().length >= 2;
  return verifier(
    champ,
    valide ? "" : "Le nom doit contenir au moins 2 caractères"
  );
}

function validerEmail(champ) {
  const valide = REGEX_EMAIL.test(champ.value.trim());
  return verifier(champ, valide ? "" : "Adresse e-mail invalide");
}

function validerMotDePasse(champ) {
  const valeur = champ.value;
  const valide = valeur.length >= 8 && /\d/.test(valeur);
  return verifier(
    champ,
    valide ? "" : "8 caractères minimum, dont un chiffre"
  );
}

function validerConfirmation(champ, champMotDePasse) {
  const valide =
    champ.value.length > 0 && champ.value === champMotDePasse.value;
  return verifier(
    champ,
    valide ? "" : "Les mots de passe ne correspondent pas"
  );
}

document.addEventListener("DOMContentLoaded", () => {
  const formConnexion = document.querySelector("#connexion");
  const formInscription = document.querySelector("#inscription");

  if (formConnexion) {
    const email = formConnexion.querySelector("#email");
    const pass = formConnexion.querySelector("#pass");

    email.addEventListener("blur", () => validerEmail(email));
    pass.addEventListener("blur", () => validerMotDePasse(pass));

    formConnexion.addEventListener("submit", (e) => {
      e.preventDefault();

      const okEmail = validerEmail(email);
      const okPass = validerMotDePasse(pass);

      if (okEmail && okPass) {
        window.location.href = "dashboard.html";
      }
    });
  }

  if (formInscription) {
    const nom = formInscription.querySelector("#nom");
    const email = formInscription.querySelector("#email");
    const pass = formInscription.querySelector("#pass");
    const passConfirm = formInscription.querySelector("#pass-confirm");

    nom.addEventListener("blur", () => validerNom(nom));
    email.addEventListener("blur", () => validerEmail(email));
    pass.addEventListener("blur", () => {
      validerMotDePasse(pass);
      if (passConfirm.value.length > 0) {
        validerConfirmation(passConfirm, pass);
      }
    });
    passConfirm.addEventListener("blur", () =>
      validerConfirmation(passConfirm, pass)
    );

    formInscription.addEventListener("submit", (e) => {
      e.preventDefault();

      const okNom = validerNom(nom);
      const okEmail = validerEmail(email);
      const okPass = validerMotDePasse(pass);
      const okConfirm = validerConfirmation(passConfirm, pass);

      if (okNom && okEmail && okPass && okConfirm) {
        window.location.href = "dashboard.html";
      }
    });
  }
});
