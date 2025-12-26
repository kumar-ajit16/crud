const table = document.getElementById("usersTable");
const msg = document.getElementById("msg");

async function loadUsers() {
  const res = await fetch(API_URL);
  const users = await res.json();

  table.innerHTML = "";

  if (users.length === 0) {
    table.innerHTML = `
      <tr>
        <td colspan="3" class="text-center">No users found</td>
      </tr>
    `;
    return;
  }

  users.forEach(user => {
    table.innerHTML += `
      <tr>
        <td>
          <input class="form-control" id="name-${user._id}" value="${user.name}">
        </td>
        <td>
          <input class="form-control" id="email-${user._id}" value="${user.email}">
        </td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="updateUser('${user._id}')">
            Update
          </button>
          <button class="btn btn-danger btn-sm" onclick="deleteUser('${user._id}')">
            Delete
          </button>
        </td>
      </tr>
    `;
  });
}

async function updateUser(id) {
  const name = document.getElementById(`name-${id}`).value.trim();
  const email = document.getElementById(`email-${id}`).value.trim();

  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email })
  });

  const data = await res.json();

  msg.innerHTML = `
    <div class="alert alert-success">
      User updated successfully
    </div>
  `;

  setTimeout(() => (msg.innerHTML = ""), 2000);
}

async function deleteUser(id) {
  if (!confirm("Are you sure you want to delete this user?")) return;

  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  msg.innerHTML = `
    <div class="alert alert-danger">
      User deleted successfully
    </div>
  `;

  loadUsers(); // reload table
  setTimeout(() => (msg.innerHTML = ""), 2000);
}

// load users on page load
loadUsers();
