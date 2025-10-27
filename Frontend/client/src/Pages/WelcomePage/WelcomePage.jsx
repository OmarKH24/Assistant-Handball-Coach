import "./WelcomePage.css";
import React from "react";
import { Outlet } from "react-router";

export default function WelcomePage() {
  return (
    <>
      <div>
        <Outlet />
      </div>
    </>
  );
}
