import { apiURL } from ".";

async function registerUser(data) {
  const response = await fetch(`${apiURL}/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const responseData = await response.json();
  if (!response.ok) {
    throw new Error(responseData.message || "Signup failed");
  }

  if (!responseData.token) {
    throw new Error("Signup response did not include a token");
  }

  localStorage.setItem("token", responseData.token);
  console.log("Signup token saved:", Boolean(localStorage.getItem("token")));
  return responseData;
}

async function loginUser(data) {
  if (!data.email || !data.password) {
    throw new Error("Provide email and password");
  }

  const response = await fetch(`${apiURL}/login`, {
    method: "POST",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify(data),
  });

  const responseData = await response.json();
  if (!response.ok) {
    throw new Error(responseData.message || "Login failed");
  }

  if (!responseData.token) {
    throw new Error("Login response did not include a token");
  }

  localStorage.setItem("token", responseData.token);
  console.log("Login token saved:", Boolean(localStorage.getItem("token")));

  return responseData;
}

async function addtoTask(task) {
  const token = localStorage.getItem("token");
  console.log("Task request has token:", Boolean(token));
  if (!token) {
    throw new Error("No saved login token. Please log in again.");
  }

  const response = await fetch(`${apiURL}/todos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(task),
  });

  const responseData = await response.json();
  console.log("Create task response status:", response.status);
  if (!response.ok) {
    throw new Error(
      responseData.error || responseData.message || "Task creation failed",
    );
  }

  return responseData;
}

async function updateTodo(id, updatedTask) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${apiURL}/todos/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updatedTask),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Todo update failed");
  }

  return data;
}

async function getTodos() {
  const token = localStorage.getItem("token");

  const response = await fetch(`${apiURL}/todos`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Todos load nahi hue");
  }

  return data;
}

async function deleteTodo(id) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${apiURL}/todos/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Todo delete failed");
  }

  return data;
}

export { registerUser, loginUser, addtoTask, updateTodo, deleteTodo, getTodos };
