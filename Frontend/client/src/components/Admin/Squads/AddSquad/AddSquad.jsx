import React, { useEffect, useState } from "react";
import { BackBtn } from "../../../../ComponentsLoader/ComponentsLoader";

export default function AddSquad({ darkMode }) {
  const [squad, setSquad] = useState({
    name: "",
    coach_id: "3165465",
    min_age: 4,
    max_age: 18,
  });
  const [coaches, setCoaches] = useState([
    { id: "3165465", name: "Al-Ahmed Adli" },
    { id: "3188865", name: "Abu Al-Teen" },
    { id: "3195765", name: "Thaer Swedan" },
  ]);
  ////////
  function handleSquadAttributes(e) {
    const { name, value } = e.target;
    setSquad((prevSquad) => ({ ...squad, [name]: value }));
  }
  ////////
  useEffect(() => {
    console.log("Squad: ", squad);
  }, [squad]);
  ///////
  return (
    <>
      <BackBtn />
      <div className={`my-2 card ${darkMode ? " spic-dark-mode" : ""}`}>
        <div className="card-header d-flex align-items-center justify-content-between">
          <h5 className="text-center h4 p-1 mb-0">
            <strong>
              Add a New <span className="text-primary">Squad</span>:
            </strong>
          </h5>
        </div>
        <div className="card-header row m-0">
          <div className="m-md-0 col-12 col-md-6 col-lg-3 form-group d-flex flex-column">
            <label htmlFor="name">Squad Name:</label>
            <input
              className="p-2"
              type="text"
              name="name"
              id="name"
              placeholder=""
              value={squad.name}
              onChange={(e) => handleSquadAttributes(e)}
            />
          </div>
          <div className="m-md-0 my-2 col-12 col-md-6 col-lg-3 form-group d-flex flex-column">
            <label htmlFor="coach_id">Responsible Coach:</label>
            <select
              className="p-2"
              style={{ width: "100%" }}
              name="coach_id"
              id="coach_id"
              value={squad.coach_id}
              onChange={(e) => handleSquadAttributes(e)}
            >
              {coaches.map((coach, index) => (
                <option value={coach.id}>{coach.name}</option>
              ))}
            </select>
          </div>
          <div className="m-lg-0 my-2 col-12 col-md-6 col-lg-3 form-group d-flex flex-column">
            <label htmlFor="min_age">Min Age:</label>
            <input
              className="p-2"
              type="number"
              name="min_age"
              id="min_age"
              placeholder=""
              value={squad.min_age}
              onChange={(e) => handleSquadAttributes(e)}
            />
          </div>
          <div className="m-lg-0 my-2 col-12 col-md-6 col-lg-3 form-group d-flex flex-column">
            <label htmlFor="max_age">Max Age:</label>
            <input
              className="p-2"
              type="number"
              name="max_age"
              id="max_age"
              placeholder=""
              value={squad.max_age}
              onChange={(e) => handleSquadAttributes(e)}
            />{" "}
          </div>
          <div className="col-12 my-4 d-flex justify-content-center">
            <button className="btn btn-primary py-2 px-5">Add</button>
          </div>
        </div>
      </div>
    </>
  );
}
