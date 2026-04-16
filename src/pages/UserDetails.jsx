import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getUser } from "../services/api";
import MapView from "./MapView";

export default function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    getUser(id).then(setUser);
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <p>{user.phone}</p>

      <MapView lat={user.latitude} lng={user.longitude}/>
    </div>
  );
}