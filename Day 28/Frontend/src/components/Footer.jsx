import React, { useContext } from "react";
import { UserDataContext } from "../context/UserContext";

const Footer = () => {
  const { user1 } = useContext(UserDataContext);
  return <div>Footer: {user1}</div>;
};

export default Footer;
