import React, { useState, useEffect } from "react";
import { Link } from "react-router";

export default function ViewSquads({ darkMode }) {
  // Squads List => get from API
  const [squads, setSquads] = useState(["", ""]);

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
  ///////////////
  /** ====================== Render Section ====================== **/
  // Function to map and render the players list
  function renderSquads() {
    return squads.map((squad, index) => {
      return (
        <tr key={index}>
          <td>{index < 9 ? "0" + (index + 1) : index + 1}.</td>
          <td>{"Squad Name"}</td>
          <td>
            <strong>{"Coach Name"}</strong>
          </td>
          <td>{"8 - 18"}</td>
          <td>{"Players Count"}</td>
          <td className="gap-2">
            <Link
              title="Squad Details"
              to={`/admin/squads/${1234}`}
              className={`btn view-button ${darkMode ? "text-light" : ""}`}
            >
              <i className="fa-regular fa-eye"></i>
            </Link>
            <button
              title="Delete Squad"
              className={`btn delete-button ${darkMode ? "text-light" : ""}`}
              onClick={() => deleteSquad(1234)}
            >
              <i className="fa-solid fa-trash" />
            </button>
          </td>
        </tr>
      );
    });
  }
  /** ====================== Delete Section ====================== **/
  async function deleteSquad(id) {
    try {
      console.log("Deleted! ", id);
    } catch (error) {
      console.log("Error in 'deleteSquad(id)': ", error);
    }
  }

  ///////////////
  return (
    <>
      <div className={`card ${darkMode ? " spic-dark-mode" : ""}`}>
        <div className="card-header d-flex align-items-center justify-content-between">
          <h5 className="text-center h4 p-1 mb-0">
            <strong>
              Club <span className="text-primary">Squads</span>:
            </strong>
          </h5>
          <Link
            to="/admin/squads/add_squad"
            type="button"
            className={`btn btn-light btn-sm d-flex align-items-center ${
              darkMode ? " spic-dark-mode" : ""
            }`}
          >
            <i className="fas fa-plus me-2"></i>
            Add New Squad
          </Link>
        </div>
        <div className="table-responsive text-nowrap">
          <table
            className={`table m-0 ${darkMode ? "table-dark " : "table-light"}`}
          >
            <thead className="">
              <tr>
                <th>#.</th>
                <th>Squad Name</th>
                <th>Coach Name</th>
                <th>Age Group</th>
                <th>Players Count</th>
                <th>Actions</th>
              </tr>
            </thead>
            {Array.isArray(squads) && squads.length > 0 ? (
              <tbody className="table-border-bottom-0">{renderSquads()}</tbody>
            ) : apiError ? (
              apiErrorMessage
            ) : squads.length === 0 ? (
              <div className="my-4 mid-bold d-flex justify-content-center">
                No results Found.
              </div>
            ) : (
              loadingMessage
            )}
          </table>
        </div>
      </div>
    </>
  );
}
