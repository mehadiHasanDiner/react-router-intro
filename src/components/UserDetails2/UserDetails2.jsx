import React, { use } from "react";

const UserDetails2 = ({ userPromise }) => {
  const { name, username } = use(userPromise);
  console.log(userPromise);
  return (
    <div>
      <p>User Name: {username}</p>
      <p> Name: {name}</p>
    </div>
  );
};

export default UserDetails2;
