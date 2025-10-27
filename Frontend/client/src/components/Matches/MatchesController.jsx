import React, { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";

export default function MatchesController({ darkMode }) {
  const navigate = useNavigate();
  const location = useLocation();

  //
  useEffect(() => {
    if (location.pathname === "/matches") {
      navigate("/matches/preview");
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
