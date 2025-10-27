import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { PaginationNav } from "../../../ComponentsLoader/ComponentsLoader";

export default function MatchesPreview({ darkMode, role }) {
  const [matches, setMatches] = useState([
    {
      id: "1234",
      date: "2025-02-04",
      tournment: "Friendly",
      place: "Salfeet",
      opponent: "Asera",
      status: "Home",
      score: { team: 28, opponent: 17 },
      squad: { id: "s1234", name: "Primary Squad" },
    },
    {
      id: "1235",
      date: "2025-02-18",
      tournment: "Friendly",
      place: "Salfeet",
      opponent: "Senjel",
      status: "Away",
      score: { team: 16, opponent: 32 },
      squad: { id: "s1234", name: "Primary Squad" },
    },
  ]); // Get from API (Admin => All Matches for All Squades || Coach => Based on the choosen squad)

  // Pagenation
  const [matchesCount, setMatchesCount] = useState(55);
  const countPerPageValues = [5, 10, 15, 20, 30, 50];
  const [countPerPage, setCounPerPage] = useState(20);
  const [pageNo, setPageNo] = useState(1);

  // Visible List (Filtered List)
  const [visibleList, setVisibleList] = useState([...matches]);
  // Filtiration
  const [squad, setSquad] = useState(0);
  // Searching
  const [searchValue, setSearchValue] = useState("");
  let [searchResults, setSearchResults] = useState([]);
  //Errors variables
  const [apiError, setApiError] = useState(false);
  const [noResults, setNoResults] = useState(false);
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
  // Rendering
  function renderMatches() {
    return visibleList.map((match, index) => {
      const result =
        match.score.team > match.score.opponent
          ? "W"
          : match.score.team === match.score.opponent
          ? "D"
          : "L";
      return (
        <tr key={index}>
          <td>{index < 9 ? "0" + (index + 1) : index + 1}.</td>
          <td>{match.date}</td>
          <td>{match.squad.name}</td>
          <td>{match.tournment}</td>
          <td>{match.status}</td>
          <td>{match.opponent}</td>
          <td
            className={`${
              result === "W"
                ? "text-success"
                : result === "L"
                ? "text-danger"
                : ""
            }`}
          >
            <strong>{result}</strong>
          </td>
          <td className="gap-2">
            <Link
              to={`/matches/preview/${1234}`}
              className={`btn view-button ${darkMode ? "text-light" : ""}`}
            >
              <i className="fa-regular fa-eye"></i>
            </Link>
            {role === "Coach" ? (
              <button
                className={`btn delete-button ${darkMode ? "text-light" : ""}`}
                onClick={() => deleteMatch(1234)}
              >
                <i className="fa-solid fa-trash" />
              </button>
            ) : (
              ""
            )}
          </td>
        </tr>
      );
    });
  }

  // Pagination Functions
  function handleCountPerPageMenu(e) {
    setCounPerPage(e.target.value);
  }
  /** ====================== Delete Section ====================== **/
  // Delete
  async function deleteMatch(id) {
    try {
      console.log("Deleted! ", id);
    } catch (error) {
      console.log("Error in 'deleteMatch(id)': ", error);
    }
  }
  ///////////////
  useEffect(() => {}, []);
  ///////////////
  return (
    <>
      <div className={`card ${darkMode ? " spic-dark-mode" : ""}`}>
        <div className="card-header d-flex align-items-center justify-content-between">
          <h5 className="text-center h4 p-1 mb-0">
            <strong>
              {role === "Admin" ? "Club " : ""}
              <span className="text-primary">Matches</span>:
            </strong>
          </h5>
          {role === "Coach" ? (
            <Link
              to="/matches/new_match"
              type="button"
              className={`btn btn-light btn-sm d-flex align-items-center ${
                darkMode ? " spic-dark-mode" : ""
              }`}
            >
              <i className="fas fa-plus me-2"></i>
              Add New Player
            </Link>
          ) : (
            ""
          )}
        </div>
        {/** Pagination */}
        <div className="card-header p-4 row m-0 d-flex justify-content-between align-items-md-center">
          <div className="col-12 col-md-3 col-lg-2">
            <label className="" style={{ fontSize: "0.95rem" }}>
              Players per Page:
            </label>
            <select
              className="form-select"
              aria-label="Default select example"
              value={countPerPage}
              onChange={handleCountPerPageMenu}
            >
              {countPerPageValues.map((value, index) => (
                <option key={index} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </div>
          <div className="p-0 d-flex justify-content-center justify-content-md-end col-12 col-md-9 col-lg-10">
            <PaginationNav
              darkMode={darkMode}
              counts={matchesCount}
              pageNo={pageNo}
              setPageNo={setPageNo}
              countPerPage={countPerPage}
            />
          </div>
        </div>
        {/** Table Content */}
        <div className="table-responsive text-nowrap">
          <table
            className={`table m-0 ${darkMode ? "table-dark " : "table-light"}`}
          >
            <thead className="">
              <tr>
                <th>#.</th>
                <th>Date</th>
                <th>Squad</th>
                <th>Tournment</th>
                <th>Status</th>
                <th>Opponent</th>
                <th>Result</th>
                <th>Actions</th>
              </tr>
            </thead>
            {Array.isArray(visibleList) && visibleList.length > 0 ? (
              <tbody className="table-border-bottom-0">{renderMatches()}</tbody>
            ) : apiError ? (
              apiErrorMessage
            ) : noResults ? (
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
