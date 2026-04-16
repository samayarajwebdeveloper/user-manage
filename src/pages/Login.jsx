import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUsers } from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const nav = useNavigate();

  const login = async () => {
    const users = await getUsers();

    const user = users.find(
      (u) => u.email === email && u.favoriteFruit === pass
    );

    if (user) {
      localStorage.setItem("auth", "true");
      nav("/dashboard");
    } else alert("Invalid");
  };

  return (
    <div className="center">
      <input placeholder="Email" onChange={(e)=>setEmail(e.target.value)} />
      <input placeholder="Password" onChange={(e)=>setPass(e.target.value)} />
      <button onClick={login}>Login</button>
    </div>
  );
}