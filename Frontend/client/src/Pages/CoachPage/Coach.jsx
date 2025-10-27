import "./Coach.css";
import React from "react";
import { Outlet } from "react-router";

export default function Coach() {
  return (
    <>
      <div>
        <Outlet />
      </div>
    </>
  );
}
