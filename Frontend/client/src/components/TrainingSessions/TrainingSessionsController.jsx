import React, { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";

export default function TrainingSessionsController({ darkMode }) {
  const navigate = useNavigate();
  const location = useLocation();

  //
  useEffect(() => {
    if (location.pathname === "/training_sessions") {
      navigate("/training_sessions/preview");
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
