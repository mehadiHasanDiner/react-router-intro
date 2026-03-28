import React, { use } from "react";

const Users2 = ({ userPromise }) => {
  const users2 = use(userPromise);
  console.log("users 2 suspense data loading", users2);

  return (
    <div>
      <h3>User 2 data </h3>
    </div>
  );
};

export default Users2;
