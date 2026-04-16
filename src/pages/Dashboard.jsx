import { useEffect, useState } from "react";
import { getUsers } from "../services/api";

export default function Dashboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUsers().then(setUsers);
  }, []);

  const total = users.length;
  const active = users.filter(u=>u.isActive).length;
  const avg = total ? users.reduce((a,b)=>a+b.age,0)/total : 0;

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Total: {total}</p>
      <p>Active: {active}</p>
      <p>Avg Age: {avg.toFixed(1)}</p>
    </div>
  );
}