import React, { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";

export default function PlayersController({ userDetailes, darkMode }) {
  const navigate = useNavigate();
  const location = useLocation();

  //
  useEffect(() => {
    if (location.pathname === "/admin/players") {
      navigate("/admin/players/preview");
    }
  }, [navigate, location.pathname]);
  return (
    <>
      <div className={`my-2`}>
        <Outlet />
      </div>
    </>
  );
}
