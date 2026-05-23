import { useState } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";
import ProfileDetails from "./components/ProfileDetails";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import usersData from "./data/users";

import "./styles/app.css";

function App() {
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading] = useState(false);

  const filteredUsers = usersData.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Navbar />

      <SearchBar search={search} setSearch={setSearch} />

      {loading ? (
        <Loader />
      ) : filteredUsers.length === 0 ? (
        <ErrorMessage />
      ) : (
        <div className="card-container">
          {filteredUsers.map((user) => (
            <ProfileCard
              key={user.id}
              user={user}
              setSelectedUser={setSelectedUser}
            />
          ))}
        </div>
      )}

      {selectedUser && (
        <ProfileDetails
          user={selectedUser}
          setSelectedUser={setSelectedUser}
        />
      )}
    </div>
  );
}

export default App;