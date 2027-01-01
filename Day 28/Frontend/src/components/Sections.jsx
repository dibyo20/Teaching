import React, { useContext } from "react";
import { UserDataContext } from "../context/UserContext";

const Sections = () => {
  const { users } = useContext(UserDataContext);
  return (
    <div>
      Sections:
      {users.map((user) => (
        <div key={user.id}>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
          <p>{user.password}</p>
        </div>
      ))}
    </div>
  );
};

export default Sections;
