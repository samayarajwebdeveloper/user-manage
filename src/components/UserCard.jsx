import { useNavigate } from "react-router-dom";

function UserCard({ user, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="card">
      <img src={user.profilePic} width="80" />
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <p>{user.company}</p>
      <p>Age: {user.age}</p>

      <button onClick={() => navigate(`/users/${user.id}`)}>View</button>
      <button onClick={() => navigate(`/edit-user/${user.id}`)}>Edit</button>
      <button onClick={() => onDelete(user.id)}>Delete</button>
    </div>
  );
}

export default UserCard;