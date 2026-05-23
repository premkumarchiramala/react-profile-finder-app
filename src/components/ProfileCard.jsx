import "../styles/profilecard.css";

function ProfileCard({ user, setSelectedUser }) {
  return (
    <div className="profile-card">
      <img src={user.image} alt={user.name} />

      <h2>{user.name}</h2>

      <p>@{user.username}</p>

      <span>{user.role}</span>

      <button onClick={() => setSelectedUser(user)}>
        View Profile
      </button>
    </div>
  );
}

export default ProfileCard;