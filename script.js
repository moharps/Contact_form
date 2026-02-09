const form = document.getElementById("contactForm");
const errorEl = document.getElementById("error");
const successEl = document.getElementById("success");
const whatsappEl = document.getElementById("whatsappLink");

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  errorEl.textContent = "";
  successEl.textContent = "";
  whatsappEl.innerHTML = "";

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name.length < 2) {
    errorEl.textContent = "Please enter your name.";
    return;
  }

  if (!validateEmail(email)) {
    errorEl.textContent = "Please enter a valid email.";
    return;
  }

  if (message.length < 10) {
    errorEl.textContent = "Message must be at least 10 characters.";
    return;
  }

  successEl.textContent = `Thanks ${name}! Click below to continue on WhatsApp.`;

  const phone = "254722453814"; 
  const text = `Message from ${name} (${email}): ${message}`;
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

  whatsappEl.innerHTML = `
    <a href="${url}" target="_blank">
      👉 Continue on WhatsApp
    </a>
  `;

  form.reset();
});
