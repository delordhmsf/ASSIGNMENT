const menuBtn=document.querySelector("#menu-btn");
const nav=document.querySelector("#nav");

if (menuBtn) {
    menuBtn.addEventListener("click", function() {
    nav.classList.toggle("open");
    });
}


const form = document.querySelector("#contact-form");
if (form) {
    const nameInput = document.querySelector("#name");
    const emailInput = document.querySelector("#email");
    const messageInput = document.querySelector("#message");
    const feedback = document.querySelector("#feedback");

    form.addEventListener("submit", function(event) {
        event.preventDefault();
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();

        feedback.className ="error";

        if (nameValue === "") {
            feedback.textContent = "Please enter your name.";
            return;
        }
        if (!emailValue.includes("@") || !emailValue.includes(".")) {
      feedback.textContent = "Please enter a valid email address.";
      emailInput.focus();
      return;
        }
        if (messageValue.length < 10) {
      feedback.textContent = "Your message should be at least 10 characters.";
      messageInput.focus();
      return;
        }
        feedback.className = "success";
    feedback.textContent = "Thank you, " + nameValue + "! Your message has been received.";
    form.reset();
  });
}