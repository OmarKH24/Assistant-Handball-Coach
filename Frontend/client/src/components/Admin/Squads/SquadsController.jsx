import React, { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";

export default function SquadsController({ userDetailes, darkMode }) {
  const navigate = useNavigate();
  const location = useLocation();

  //
  useEffect(() => {
    if (location.pathname === "/admin/squads") {
      navigate("/admin/squads/preview");
    }
  }, [navigate, location.pathname]);
  return (
    <>
      <div className={`my-2 `}>
        <Outlet />
      </div>
    </>
  );
}
