import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getUser, updateUser } from "../services/api";

export default function EditUser() {
  const { id } = useParams();
  const [form, setForm] = useState({});
  const nav = useNavigate();

  useEffect(()=>{
    getUser(id).then(setForm);
  },[]);

  const submit = async () => {
    await updateUser(id, form);
    nav(`/users/${id}`);
  };

  return (
    <div>
      <input value={form.name || ""} onChange={e=>setForm({...form,name:e.target.value})}/>
      <input value={form.email || ""} onChange={e=>setForm({...form,email:e.target.value})}/>
      <button onClick={submit}>Update</button>
    </div>
  );
}