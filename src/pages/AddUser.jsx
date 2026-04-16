import { useState } from "react";
import { addUser } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function AddUser() {
  const [form, setForm] = useState({});
  const [err, setErr] = useState({});
  const nav = useNavigate();

  const validate = () => {
    let e = {};
    if (!form.name || form.name.length < 3) e.name="Invalid";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email="Invalid";
    if (form.age < 18) e.age="Age >18";
    return e;
  };

  const submit = async () => {
    const e = validate();
    setErr(e);
    if (Object.keys(e).length===0){
      await addUser(form);
      nav("/users");
    }
  };

  return (
    <div>
      <input placeholder="Name" onChange={e=>setForm({...form,name:e.target.value})}/>
      <p>{err.name}</p>

      <input placeholder="Email" onChange={e=>setForm({...form,email:e.target.value})}/>
      <p>{err.email}</p>

      <input placeholder="Age" onChange={e=>setForm({...form,age:+e.target.value})}/>
      <p>{err.age}</p>

      <button onClick={submit}>Add</button>
    </div>
  );
}