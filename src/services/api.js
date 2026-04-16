const URL = "http://localhost:3001/users";

export const getUsers = () => fetch(URL).then(res => res.json());
export const getUser = (id) => fetch(`${URL}/${id}`).then(r => r.json());

export const addUser = (data) =>
  fetch(URL, { method: "POST", body: JSON.stringify(data), headers: { "Content-Type": "application/json" } });

export const updateUser = (id, data) =>
  fetch(`${URL}/${id}`, { method: "PUT", body: JSON.stringify(data), headers: { "Content-Type": "application/json" } });

export const deleteUser = (id) =>
  fetch(`${URL}/${id}`, { method: "DELETE" });