// Contact : copier l'adresse e-mail
const btn = document.getElementById("copy");
const status = document.getElementById("status");

if (btn) {
  btn.addEventListener("click", async () => {
    const mail = "brewanhammerschmidt@gmail.com";
    try {
      await navigator.clipboard.writeText(mail);
      status.textContent = "Adresse copiée.";
    } catch (e) {
      status.textContent = "Copie impossible : " + mail;
    }
    setTimeout(() => (status.textContent = ""), 3000);
  });
}
