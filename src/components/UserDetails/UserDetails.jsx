import React from "react";
import { useLoaderData, useNavigate, useParams } from "react-router";

const UserDetails = () => {
  const userDetails = useLoaderData();
  const { website, name } = userDetails;

  //   const { userId } = useParams();
  const params = useParams();
  console.log(params.userId);

  const navigate = useNavigate();

  return (
    <div>
      <h5>Detail Page</h5>
      <h3>Name: {name}</h3>
      <p>Website: {website}</p>
      <button onClick={() => navigate(-1)}>Go Back</button>
    </div>
  );
};

export default UserDetails;
