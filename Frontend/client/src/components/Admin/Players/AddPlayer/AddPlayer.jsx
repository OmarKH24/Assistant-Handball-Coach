import React, { useEffect, useState } from "react";
import {
  FilterableDropdown,
  BackBtn,
} from "../../../../ComponentsLoader/ComponentsLoader";

export default function AddPlayer({ darkMode }) {
  /** States */
  const [player, setPlayer] = useState({
    player_id: "",
    first_name: "",
    last_name: "",
    squad_id: "",
    position: "",
    t_shirt: -99,
    birth_date: "",
  });
  const squads = [
    { value: "S1", name: "First Team" },
    { value: "S2", name: "Second Team" },
    { value: "S3", name: "Junior Team" },
  ];
  /** =================== Functions ====================== */
  // handle changes
  function handlePlayerAttributes(e) {
    const { name, value } = e.target;
    setPlayer((prevPlayer) => ({ ...prevPlayer, [name]: value }));
  }

  // handle Submit
  function addPlayer() {
    console.log("Player Added! and his attributes: ", player);
  }
  //////////
  useEffect(() => {
    console.log("Player: ", player);
  }, [player]);
  //////////
  return (
    <>
      <BackBtn />
      <div className={`my-2 card ${darkMode ? " spic-dark-mode" : ""}`}>
        <div className="card-header d-flex align-items-center">
          <h5 className="text-center h4 p-3 mb-0">
            <strong>Add a New Player:</strong>
          </h5>
        </div>
        <div className="card-header py-3 row m-0 d-flex justify-content-md-center align-items-center">
          <div className="form-group d-flex flex-column col-12 col-md-4">
            <label htmlFor="player_id">Player National ID:</label>
            <input
              type="text"
              className="form-control"
              id="player_id"
              name="player_id"
              value={player.player_id}
              onChange={(e) => handlePlayerAttributes(e)}
            />
          </div>
        </div>
        <div className="card-header py-3 row m-0 d-flex justify-content-md-evenly align-items-center">
          <div className="form-group d-flex flex-column col-12 col-md-4">
            <label htmlFor="first_name">First Name:</label>
            <input
              type="text"
              className="form-control"
              id="first_name"
              name="first_name"
              value={player.first_name}
              onChange={(e) => handlePlayerAttributes(e)}
            />
          </div>
          <div className="form-group d-flex flex-column col-12 col-md-4">
            <label htmlFor="last_name">Last Name:</label>
            <input
              type="text"
              className="form-control"
              id="last_name"
              name="last_name"
              value={player.last_name}
              onChange={(e) => handlePlayerAttributes(e)}
            />
          </div>
        </div>
        <div className="card-header py-3 row m-0 d-flex justify-content-md-evenly align-items-center">
          <div className="form-group d-flex flex-column col-12 col-md-3">
            <label htmlFor="squad_id">Squad:</label>
            <FilterableDropdown
              name="squad_id"
              items={squads}
              handleFunction={handlePlayerAttributes}
              filterType={"No Squad"}
            />
          </div>
          <div className="form-group d-flex flex-column col-12 col-md-3">
            <label htmlFor="position">Position:</label>
            <input
              type="text"
              className="form-control"
              id="position"
              name="position"
              value={player.position}
              onChange={(e) => handlePlayerAttributes(e)}
            />
          </div>
          <div className="form-group d-flex flex-column col-12 col-md-3">
            <label htmlFor="t_shirt">T-Shirt Number:</label>
            <input
              type="number"
              className="form-control"
              id="t_shirt"
              name="t_shirt"
              value={player.t_shirt}
              onChange={(e) => handlePlayerAttributes(e)}
            />
          </div>
          <div className="form-group d-flex flex-column col-12 col-md-3">
            <label htmlFor="birth_date">Birth Date:</label>
            <input
              type="date"
              className="form-control"
              id="birth_date"
              name="birth_date"
              value={player.birth_date}
              onChange={(e) => handlePlayerAttributes(e)}
            />
          </div>
        </div>

        <div className="d-flex justify-content-center">
          <button onClick={() => addPlayer()} className="my-4 btn btn-primary">
            Add Player
          </button>
        </div>
      </div>
    </>
  );
}
