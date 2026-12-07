function verifier(champ, message) {
  document.querySelector(`#err-${champ.id}`).textContent = message;
  champ.setAttribute("aria-invalid", message ? "true" : "false");
  return message === "";
}
function submitRegistre(e) {
  var nom = document.getElementById("nom").value;
  var email = document.getElementById("email").value;
  var pass = document.getElementById("pass").value;

  if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    var err = (document.querySelector("#err-email").textContent =
      "email invalid");
    return err;
  } else console.log("done");
  if (pass.length < 8) {
    var err = (document.querySelector("#err-pass").textContent =
      "password est inf a 8");
    console.log("password est inf a 8");
    return err;
  }
  if (nom.trim() < 2) {
    var err = (document.querySelector("#err-nom").textContent =
      "nom est inf a 2");
    return err;
  }
}
