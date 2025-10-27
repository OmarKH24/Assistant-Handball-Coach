import React, { useEffect } from "react";
import { Navbar } from "../../ComponentsLoader/ComponentsLoader";

function Header({ darkMode, userDetailes }) {
  //NavBars
  const defaultNavBarValues = [{ id: 10, text: "Login", path: "/login" }];
  //
  const adminNavBarValues = [
    { id: 1, text: "Home", path: "admin/home" },
    { id: 2, text: "Squads", path: "admin/squads" },
    { id: 3, text: "Training Sessions", path: "/training_sessions" },
    { id: 4, text: "Matches", path: "/matches" },
    { id: 5, text: "Players", path: "admin/players" },
    { id: 6, text: "Users", path: "admin/users" },
    { id: 0, text: "|", path: null },
  ];
  //
  const coachNavBarValues = [
    { id: 1, text: "Home", path: "/coach/home" },
    { id: 2, text: "Squads", path: "/coach/squads" },
    { id: 3, text: "Training Sessions", path: "/training_sessions" },
    { id: 4, text: "Matches", path: "/matches" },
    { id: 0, text: "|", path: null },
  ];

  useEffect(() => {
    console.log("Header.jsx: ", userDetailes.role);
  }, []);

  /////////////////////////
  return (
    <header
      className={`${
        darkMode ? "spic-dark-mode" : "main-bg"
      } all-Mid-shadow w-100 sticky-top`}
    >
      <Navbar
        values={
          userDetailes.role === "Admin"
            ? adminNavBarValues
            : userDetailes.role === "Coach"
            ? coachNavBarValues
            : defaultNavBarValues
        }
        userDetailes={userDetailes}
        darkMode={darkMode}
      />
    </header>
  );
}

export default Header;
