import React, { useState, useEffect } from "react";
import {
  FilterableDropdown,
  PaginationNav,
  SearchBar,
} from "../../../../ComponentsLoader/ComponentsLoader";
import players from "./playersList.json"; // Players List => get from API
import { Link } from "react-router";

export default function ViewPlayers({ darkMode }) {
  // Players List => get from API
  // const [players, setPlayers] = useState([]);

  // Squads List => get from API
  const squads = [
    { name: "All", value: 0 },
    { name: "First Team" },
    { name: "Second Team" },
    { name: "Junior Team" },
  ]; // Players Count => get from API
  const [playersCount, setPlayersCount] = useState(55); // for pagination

  /**
   *  States
   */
  // for pagination
  const countPerPageValues = [5, 10, 15, 20, 30, 50];
  const [countPerPage, setCounPerPage] = useState(20);
  const [pageNo, setPageNo] = useState(1);
  // Visible List (Filtered List)
  const [visibleList, setVisibleList] = useState([...players.players]);
  // Filtiration
  const [squad, setSquad] = useState(0);
  const [ageFilter, setAgeFilter] = useState({ min_age: 5, max_age: 35 });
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
  /**
   * Functions
   */
  function clearResults() {
    setVisibleList([...players.players]);
  }
  /** ====================== Search Section ====================== **/
  function handleSearchValue(value) {
    if (value.trim() === "") {
      clearResults();
      setSearchValue(value);
    } else {
      setSearchValue(value);
    }
  }
  function handleSearching() {
    console.log("Start Searching ...");
    if (searchValue.trim() === "") {
      return;
    }
    let srchResultsArray = players.players.filter((player) =>
      (
        player.first_name.toLowerCase() + player.last_name.toLowerCase()
      ).includes(searchValue.toLowerCase())
    );
    if (srchResultsArray.length === 0) {
      setVisibleList([]);
      setNoResults(true);
    } else {
      setSearchResults(srchResultsArray);
    }
  }

  /** ====================== Filter Section ====================== **/
  // Handle Filitiration
  function handleSquad(e) {
    setSquad(e.target.value);
  }
  function handleFiltiration(option) {
    console.log("Filter ... ");
    const squadOptions = squads.map((squad, index) => {
      return squad.name;
    });
    // No Search has been done
    if (searchResults.length === 0 || !searchResults || searchValue === "") {
      if (option === "0") {
        console.log("No filtterrr");
        clearResults();
      } else if (squadOptions.includes(option)) {
        const filteredPlayers = players.players.filter(
          (player) => player.squad_name === option
        );
        setVisibleList(filteredPlayers);
      }
    } else {
      if (option === 0) {
        console.log("No filtterrr");
        setVisibleList(searchResults);
      } else if (squadOptions.includes(option)) {
        const filteredPlayers = searchResults.filter(
          (player) => player.squad_name === option
        );
        setVisibleList(filteredPlayers);
      }
    }
    if (visibleList.length === 0) {
      setNoResults(true);
    }
  }
  // Age Filitiration
  function handleAgeAtributes(e) {
    const { name, value } = e.target;
    const intValue = value ? parseInt(value, 10) : "";

    setAgeFilter((prevFilter) => {
      let updatedFilter = { ...prevFilter, [name]: intValue };

      // Ensure min_age is not lower than 4
      if (name === "min_age" && intValue < 4) {
        updatedFilter.min_age = 4;
      }

      // Ensure min_age is not more than max_age
      if (name === "min_age" && intValue > prevFilter.max_age) {
        updatedFilter.min_age = prevFilter.max_age;
      }

      // Ensure max_age is not less than min_age
      if (name === "max_age" && intValue < prevFilter.min_age) {
        updatedFilter.max_age = prevFilter.min_age;
      }

      return updatedFilter;
    });
  }

  /** ====================== Render Section ====================== **/
  // Function to map and render the players list
  function renderPlayers() {
    return visibleList.map((player, index) => {
      if (player.age >= ageFilter.min_age && player.age <= ageFilter.max_age)
        return (
          <tr key={index}>
            <td>{index < 9 ? "0" + (index + 1) : index + 1}.</td>
            <td>
              {player.first_name} {player.last_name}
            </td>
            <td>
              <strong>
                {player.squad_name.length > 0 ? player.squad_name : "No Squad"}
              </strong>
            </td>
            <td>{player.position}</td>
            <td>{player.t_shirt}</td>
            <td>{player.age}</td>
            <td className="gap-2">
              <Link
                to={`/admin/players/${1234}`}
                state={{ player: player }}
                className={`btn view-button ${darkMode ? "text-light" : ""}`}
              >
                <i className="fa-regular fa-eye"></i>
              </Link>
              <button
                className={`btn delete-button ${darkMode ? "text-light" : ""}`}
                onClick={() => deletePlayer(1234)}
              >
                <i className="fa-solid fa-trash" />
              </button>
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
  async function deletePlayer(id) {
    try {
      console.log("Deleted! ", id);
    } catch (error) {
      console.log("Error in 'deletePlayer(id)': ", error);
    }
  }
  //////////////////////
  /**
   * Effects
   */
  useEffect(() => {
    // Filter and display users when the filter option or data changes
    console.log("Filter Value: ", squad);
    handleFiltiration(squad);
  }, [squad, searchResults]);

  useEffect(() => {
    // Search for users when the search value changes
    console.log("Search Value: ", searchValue);
    handleSearching();
  }, [searchValue]);

  useEffect(() => {
    //console.log("ageFilter Value: ", ageFilter);
  }, [ageFilter]);
  ////////////////
  return (
    <>
      <div className="my-2">
        <div className={`card ${darkMode ? " spic-dark-mode" : ""}`}>
          <div className="card-header d-flex align-items-center justify-content-between">
            <h5 className="text-center h4 p-1 mb-0">
              <strong>
                Club <span className="text-primary">Players</span>:
              </strong>
            </h5>
            <Link
              to="/admin/players/add_player"
              type="button"
              className={`btn btn-light btn-sm d-flex align-items-center ${
                darkMode ? " spic-dark-mode" : ""
              }`}
            >
              <i className="fas fa-plus me-2"></i>
              Add New Player
            </Link>
          </div>
          {/** Squad Filtiration & Search & Age Range */}
          <div className="card-header p-4 row m-0 d-flex justify-content-between align-items-md-center">
            <div className="col-12 col-md-3 col-lg-2">
              <FilterableDropdown
                darkMode={darkMode}
                filterType={"Select Squads"}
                items={squads}
                handleFunction={handleSquad}
                selectedValue={squad}
              />
            </div>
            <div className="col-12 col-md-5 col-lg-4">
              <SearchBar
                darkMode={darkMode}
                handleSearchValue={handleSearchValue}
                val={searchValue}
                placeHolder={"Search for a Player ..."}
              />
            </div>
            <div className="col-12 col-md-4 col-lg-3 row m-0">
              <div className="form-group d-flex flex-column col-6">
                <label htmlFor="min_age">Min Age:</label>
                <input
                  type="number"
                  className="form-control"
                  id="min_age"
                  name="min_age"
                  value={ageFilter.min_age}
                  onChange={(e) => handleAgeAtributes(e)}
                />
              </div>
              <div className="form-group d-flex flex-column col-6 ">
                <label htmlFor="max_age">Max Age:</label>
                <input
                  type="number"
                  className="form-control"
                  id="max_age"
                  name="max_age"
                  value={ageFilter.max_age}
                  onChange={(e) => handleAgeAtributes(e)}
                />
              </div>
            </div>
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
                counts={playersCount}
                pageNo={pageNo}
                setPageNo={setPageNo}
                countPerPage={countPerPage}
              />
            </div>
          </div>
          <div className="table-responsive text-nowrap">
            <table
              className={`table m-0 ${
                darkMode ? "table-dark " : "table-light"
              }`}
            >
              <thead className="">
                <tr>
                  <th>#.</th>
                  <th>Full Name</th>
                  <th>Squad</th>
                  <th>Position</th>
                  <th>T-Shirt</th>
                  <th>Age</th>
                  <th>Actions</th>
                </tr>
              </thead>
              {Array.isArray(visibleList) && visibleList.length > 0 ? (
                <tbody className="table-border-bottom-0">
                  {renderPlayers()}
                </tbody>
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
      </div>
    </>
  );
}
