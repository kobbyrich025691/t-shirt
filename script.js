document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".contact-form");
  const msg = document.createElement("p");
  msg.classList.add("form-msg");
  form.appendChild(msg);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const response = await fetch(form.action, {
      method: form.method,
      body: data,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      msg.textContent = "✅ Order sent! We'll reply to you soon.";
      msg.className = "form-msg success";
      form.reset();
    } else {
      msg.textContent = "❌ Error sending order. Please try again.";
      msg.className = "form-msg error";
    }
  });
});