import { createContext } from "react";

export const UserDataContext = createContext();

const userContext = ({ children }) => {
  const users = [
    {
      id: 1,
      name: "John Doe",
      email: "johndoe@gmail.com",
      password: "123456",
    },
    {
      id: 2,
      name: "Jane Doe",
      email: "janedoe@gmail.com",
      password: "123456",
    },
  ];
  const user1 = "Diganta";
  return (
    <UserDataContext.Provider value={{ users, user1 }}>
      {children}
    </UserDataContext.Provider>
  );
};

export default userContext;
