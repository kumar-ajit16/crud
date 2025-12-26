document.getElementById("registerForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  const msg = document.getElementById("msg");
  msg.innerHTML = "";

  // DEBUG (IMPORTANT)
  console.log({ name, email, password });

  if (!name || !email || !password) {
    msg.innerHTML = `<div class="alert alert-danger">All fields are required</div>`;
    return;
  }

  try {
    const res = await fetch(`${API_URL}/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      msg.innerHTML = `<div class="alert alert-danger">${data.message}</div>`;
      return;
    }

    msg.innerHTML = `<div class="alert alert-success">${data.message}</div>`;

    setTimeout(() => {
      window.location.href = "users.html";
    }, 1000);

  } catch (error) {
    msg.innerHTML = `<div class="alert alert-danger">Backend not reachable</div>`;
  }
});
