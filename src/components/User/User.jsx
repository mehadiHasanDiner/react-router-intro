import React, { Suspense, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import UserDetails2 from "../UserDetails2/UserDetails2";

const User = ({ user }) => {
  const [showInfo, setShowInfo] = useState(false);
  const { id, name, email, phone } = user;

  const userPromise = fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  ).then((res) => res.json());

  const userStyle = {
    border: "2px solid yellow",
    borderRadius: "10px",
    margin: "10px",
  };
  const navigate = useNavigate();
  const handleNavigate = () => {
    navigate(`/users/${id}`);
  };
  return (
    <div style={userStyle}>
      <h3>{name}</h3>
      <p>Phone: {phone}</p>
      <p>Phone: {email}</p>
      <Link to={`/users/${id}`}>Show Details</Link>
      <button onClick={handleNavigate}>User Details Button</button>
      <button onClick={() => setShowInfo(!showInfo)}>
        {showInfo ? "Hide Info" : "Show Info"}
      </button>
      {showInfo && (
        <Suspense fallback={<span>Loading....</span>}>
          <UserDetails2 userPromise={userPromise}></UserDetails2>
        </Suspense>
      )}
    </div>
  );
};

export default User;
