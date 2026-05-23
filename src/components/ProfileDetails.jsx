import "../styles/details.css";

function ProfileDetails({ user, setSelectedUser }) {
  return (
    <div className="details-overlay">
      <div className="details-card">
        <button
          className="close-btn"
          onClick={() => setSelectedUser(null)}
        >
          X
        </button>

        <img src={user.image} alt={user.name} />

        <h2>{user.name}</h2>

        <p>@{user.username}</p>

        <h4>{user.role}</h4>

        <p>{user.bio}</p>

        <div className="stats">
          <div>
            <h3>{user.followers}</h3>
            <span>Followers</span>
          </div>

          <div>
            <h3>{user.following}</h3>
            <span>Following</span>
          </div>

          <div>
            <h3>{user.posts}</h3>
            <span>Posts</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileDetails;