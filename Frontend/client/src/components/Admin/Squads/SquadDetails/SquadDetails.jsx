import React, { useEffect, useState } from "react";
import { BackBtn } from "../../../../ComponentsLoader/ComponentsLoader";
import Coach from "../../../../Pages/CoachPage/Coach";
import { Link } from "react-router";

export default function SquadDetails({ darkMode }) {
  const [squad, setSquad] = useState({
    name: "Primary",
    coach: { coach_id: "684684", name: "Al-Ahmad Adli" },
    min_age: 8,
    max_age: 18,
    players: [
      {
        id: "1234",
        first_name: "Ahmad",
        last_name: "Edwan",
        position: "Playmaker",
        t_shirt: 10,
        age: 23,
      },
    ],
  });
  const [coaches, setCoaches] = useState([
    { id: "3165465", name: "Al-Ahmed Adli" },
    { id: "3188865", name: "Abu Al-Teen" },
    { id: "3195765", name: "Thaer Swedan" },
  ]);
  // Editing
  const [isEditing, setIsEditing] = useState(false);
  // Searching
  //Errors variables
  const [apiError, setApiError] = useState(false);
  const apiErrorMessage = (
    <div className="w-100 h-100 d-flex flex-column align-items-center">
      <div className="alert alert-danger my-4 mid-bold w-100 d-flex justify-content-center">
        Error!!!
      </div>
      <div className="my-4 mid-bold">
        Theres a proplem! Please wait for us to solve the proplem.
      </div>
    </div>
  );
  let loadingMessage = (
    <div className="d-flex justify-content-center align-items-center my-4">
      <div className="spinner-border text-primary" role="status">
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
  /////////
  // Render Players
  function renderPlayers() {
    return squad?.players?.map((player, index) => (
      <tr key={index}>
        {" "}
        <td>{index < 9 ? "0" + (index + 1) : index + 1}.</td>
        <td>{player.first_name + " " + player.last_name}</td>
        <td>{player.position}</td>
        <td>{player.t_shirt}</td>
        <td>{player.age}</td>
        <td className="gap-2">
          <Link
            title="Player Details"
            to={`/admin/players/${1234}`}
            state={{ player: player }}
            className={`btn view-button ${darkMode ? "text-light" : ""}`}
          >
            <i className="fa-regular fa-eye"></i>
          </Link>
          {isEditing ? (
            <button
              title="Remove Player"
              className={`btn delete-button ${darkMode ? "text-light" : ""}`}
              onClick={() => deletePlayer(1234)}
            >
              <i className="fa-solid fa-x" />
            </button>
          ) : (
            ""
          )}
        </td>
      </tr>
    ));
  }
  /** ====================== Update Section ====================== **/
  // Handle Update Button
  function handleUpdatePlayer() {
    setIsEditing(!isEditing);
    if (isEditing) {
      console.log("Updated! squad:", squad);
    } else {
      return;
    }
  }
  //
  function handleSquadAttributes(e) {
    const { name, value } = e.target;
    setSquad((prevSquad) => ({ ...squad, [name]: value }));
  }
  /** ====================== Delete Section ====================== **/
  async function deletePlayer(id) {
    try {
      console.log("Deleted! ", id);
    } catch (error) {
      console.log("Error in 'deletePlayer(id)': ", error);
    }
  }
  /////////
  useEffect(() => {}, []);
  /////////
  return (
    <>
      <BackBtn />
      <div className={`my-2 card ${darkMode ? " spic-dark-mode" : ""}`}>
        <div className="card-header d-flex align-items-center">
          <h5 className="text-start h4 p-1 mb-0">
            <strong>
              <span className=" text-primary ">
                {isEditing ? (
                  <input
                    className="w-50"
                    type="text"
                    name="name"
                    id="name"
                    placeholder=""
                    value={squad.name}
                    onChange={(e) => handleSquadAttributes(e)}
                  />
                ) : (
                  squad.name
                )}{" "}
              </span>
              Name:
            </strong>
          </h5>
        </div>
        <div
          className={`p-3 card-header d-flex flex-column flex-md-row  justify-content-between`}
        >
          <div className={`d-flex  ${isEditing ? "flex-column" : "gap-2"}`}>
            <strong>Responsible Coach: </strong>
            {isEditing ? (
              <select
                className="p-2"
                style={{ width: "100%" }}
                name="coach_id"
                id="coach_id"
                value={squad.coach.coach_id}
                onChange={(e) => handleSquadAttributes(e)}
              >
                {coaches.map((coach, index) => (
                  <option value={coach.id}>{coach.name}</option>
                ))}
              </select>
            ) : (
              <span>
                <strong className="text-primary">{squad.coach.name}</strong>
              </span>
            )}
          </div>
          <div className={`d-flex flex-column flex-md-row gap-4  my-2 my-md-0`}>
            <div className={`d-flex  ${isEditing ? "flex-column" : "gap-2"}`}>
              <strong>Min Age: </strong>
              {isEditing ? (
                <input
                  type="number"
                  name="min_age"
                  id="min_age"
                  placeholder=""
                  value={squad.min_age}
                  onChange={(e) => handleSquadAttributes(e)}
                />
              ) : (
                <span>
                  <strong className="text-primary">
                    {squad.min_age} Years
                  </strong>
                </span>
              )}
            </div>
            <div className={`d-flex  ${isEditing ? "flex-column" : "gap-2"}`}>
              <strong>Max Age: </strong>
              {isEditing ? (
                <input
                  type="number"
                  name="max_age"
                  id="max_age"
                  placeholder=""
                  value={squad.max_age}
                  onChange={(e) => handleSquadAttributes(e)}
                />
              ) : (
                <span>
                  <strong className="text-primary">
                    {squad.max_age} Years
                  </strong>
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="table-responsive text-nowrap">
          <table
            className={`table m-0 ${darkMode ? "table-dark " : "table-light"}`}
          >
            <thead className="">
              <tr>
                <th>#.</th>
                <th>Full Name</th>
                <th>Position</th>
                <th>T-Shirt</th>
                <th>Age</th>
                <th>Actions</th>
              </tr>
            </thead>
            {Array.isArray(squad.players) && squad.players.length > 0 ? (
              <tbody className="table-border-bottom-0">{renderPlayers()}</tbody>
            ) : apiError ? (
              apiErrorMessage
            ) : squad.players.length === 0 ? (
              <div className="my-4 mid-bold d-flex justify-content-center">
                No Players Found.
              </div>
            ) : (
              loadingMessage
            )}
          </table>
          <div className="card-header d-flex justify-content-center">
            <button
              className="btn btn-primary"
              onClick={() => handleUpdatePlayer()}
            >
              {isEditing ? "Update Squad" : "Edit Squad"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
