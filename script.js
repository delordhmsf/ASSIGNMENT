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
  const feedback = document.querySelector("#form-feedback");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const messageValue = messageInput.value.trim();

    feedback.className = "error";

    if (nameValue === "") {
      feedback.textContent = "Please enter your name.";
      nameInput.focus();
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
const gatherings = [
  "Sunday Service: 7:30 am",
  "Wednesday Prayer Meeting: 6:00 pm",
  "Friday Prayer Meeting: 7:00 am"
];
const gList = document.querySelector("#gatherings");

if (gList) {
  gatherings.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    gList.append(li);
  });
}