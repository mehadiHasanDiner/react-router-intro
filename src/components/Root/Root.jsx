import React from "react";
import Header from "../Header/Header";
import { Outlet, useNavigation } from "react-router";
import Sidebar from "../Sidebar/Sidebar";
import Footer from "../Footer/Footer";
import "./Root.css";

const Root = () => {
  const navigation = useNavigation();
  const isNavigating = Boolean(navigation.location);
  return (
    <div>
      <Header />
      <div
        style={{
          display: "flex",
          gap: "30px",
        }}
      >
        <Sidebar />
        <div
          style={{
            border: "2px solid blue",
            padding: "5px",
          }}
        >
          {isNavigating && <p>Loading......</p>}
          <Outlet />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Root;
