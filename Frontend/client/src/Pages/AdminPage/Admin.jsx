import "./Admin.css";
import React from "react";
import { Outlet } from "react-router";

export default function Admin() {
  return (
    <>
      <div>
        <Outlet />
      </div>
    </>
  );
}
