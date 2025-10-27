import React, { Suspense } from "react";
import { Navigate, Routes, Route } from "react-router";
import PrivateRoute from "../../Utils/PrivateRoute";
import {
  AddPlayer,
  Admin,
  AdminDashboard,
  Coach,
  CoachDashboard,
  PlayerProfile,
  PlayersController,
  SquadsController,
  ViewSquads,
  ViewPlayers,
  WelcomePage,
  AddSquad,
  SquadDetails,
  TrainingSessionsController,
  SessionsPreview,
  AddSession,
  SessionDetails,
  MatchesController,
  MatchesPreview,
  MatchDetails,
  NewMatch,
  NotFoundPath,
} from "../../ComponentsLoader/ComponentsLoader";

export default function Main({ darkMode, userDetailes }) {
  return (
    <>
      <div className="container my-5">
        <Routes>
          {/*** General Path - "..domain.../your_path" ***/}
          <Route
            path="/"
            element={
              <Suspense
                fallback={
                  <div className="center-container">
                    <div className="spinner-border text-primary" role="status">
                      <span className="sr-only">Loading...</span>
                    </div>
                  </div>
                }
              >
                {userDetailes.role === "Admin" ? (
                  <AdminDashboard darkMode={darkMode} />
                ) : userDetailes.role === "Coach" ? (
                  <CoachDashboard darkMode={darkMode} />
                ) : (
                  <WelcomePage darkMode={darkMode} />
                )}
              </Suspense>
            }
          >
            {/** /home */}
            <Route
              path="/home"
              element={
                <Suspense
                  fallback={
                    <div className="center-container">
                      <div
                        className="spinner-border text-primary"
                        role="status"
                      >
                        <span className="sr-only">Loading...</span>
                      </div>
                    </div>
                  }
                >
                  {userDetailes.role === "Admin" ? (
                    <AdminDashboard darkMode={darkMode} />
                  ) : userDetailes.role === "Coach" ? (
                    <CoachDashboard darkMode={darkMode} />
                  ) : (
                    <WelcomePage darkMode={darkMode} />
                  )}
                </Suspense>
              }
            />
          </Route>
          {/** Training Session*/}
          <Route
            path="/training_sessions"
            element={
              <Suspense
                fallback={
                  <div className="center-container">
                    <div className="spinner-border text-primary" role="status">
                      <span className="sr-only">Loading...</span>
                    </div>
                  </div>
                }
              >
                <TrainingSessionsController darkMode={darkMode} />
              </Suspense>
            }
          >
            <Route
              path="/training_sessions/preview"
              element={
                <Suspense
                  fallback={
                    <div className="center-container">
                      <div
                        className="spinner-border text-primary"
                        role="status"
                      >
                        <span className="sr-only">Loading...</span>
                      </div>
                    </div>
                  }
                >
                  <SessionsPreview darkMode={darkMode} />
                </Suspense>
              }
            />
            <Route
              path="/training_sessions/preview/:id"
              element={
                <Suspense
                  fallback={
                    <div className="center-container">
                      <div
                        className="spinner-border text-primary"
                        role="status"
                      >
                        <span className="sr-only">Loading...</span>
                      </div>
                    </div>
                  }
                >
                  <SessionDetails darkMode={darkMode} />
                </Suspense>
              }
            />
            <Route
              path="/training_sessions/add_session"
              element={
                <Suspense
                  fallback={
                    <div className="center-container">
                      <div
                        className="spinner-border text-primary"
                        role="status"
                      >
                        <span className="sr-only">Loading...</span>
                      </div>
                    </div>
                  }
                >
                  <PrivateRoute
                    allowedRoles={["Coach"]}
                    userRole={userDetailes.role}
                  >
                    <AddSession darkMode={darkMode} />
                  </PrivateRoute>
                </Suspense>
              }
            />
          </Route>
          {/** Matches*/}
          <Route
            path="/matches"
            element={
              <Suspense
                fallback={
                  <div className="center-container">
                    <div className="spinner-border text-primary" role="status">
                      <span className="sr-only">Loading...</span>
                    </div>
                  </div>
                }
              >
                <MatchesController darkMode={darkMode} />
              </Suspense>
            }
          >
            <Route
              path="/matches/preview"
              element={
                <Suspense
                  fallback={
                    <div className="center-container">
                      <div
                        className="spinner-border text-primary"
                        role="status"
                      >
                        <span className="sr-only">Loading...</span>
                      </div>
                    </div>
                  }
                >
                  <MatchesPreview
                    darkMode={darkMode}
                    role={userDetailes.role}
                  />
                </Suspense>
              }
            />
            <Route
              path="/matches/preview/:id"
              element={
                <Suspense
                  fallback={
                    <div className="center-container">
                      <div
                        className="spinner-border text-primary"
                        role="status"
                      >
                        <span className="sr-only">Loading...</span>
                      </div>
                    </div>
                  }
                >
                  <MatchDetails darkMode={darkMode} />
                </Suspense>
              }
            />
            <Route
              path="/matches/new_match"
              element={
                <Suspense
                  fallback={
                    <div className="center-container">
                      <div
                        className="spinner-border text-primary"
                        role="status"
                      >
                        <span className="sr-only">Loading...</span>
                      </div>
                    </div>
                  }
                >
                  <PrivateRoute
                    allowedRoles={["Coach"]}
                    userRole={userDetailes.role}
                  >
                    <NewMatch darkMode={darkMode} />
                  </PrivateRoute>
                </Suspense>
              }
            />
          </Route>
          {/*** Admin Path - "..domain.../admin/your_path" ***/}
          <Route
            path="/admin"
            element={
              <Suspense
                fallback={
                  <div className="center-container">
                    <div className="spinner-border text-primary" role="status">
                      <span className="sr-only">Loading...</span>
                    </div>
                  </div>
                }
              >
                <PrivateRoute
                  allowedRoles={["Admin"]}
                  userRole={userDetailes.role}
                >
                  <Admin darkMode={darkMode} />
                </PrivateRoute>
              </Suspense>
            }
          >
            {/** /admin/home */}
            <Route
              path="/admin/home"
              element={
                <Suspense
                  fallback={
                    <div className="center-container">
                      <div
                        className="spinner-border text-primary"
                        role="status"
                      >
                        <span className="sr-only">Loading...</span>
                      </div>
                    </div>
                  }
                >
                  <AdminDashboard darkMode={darkMode} />
                </Suspense>
              }
            />
            {/** /admin/players */}
            <Route
              path="/admin/players"
              element={
                <Suspense
                  fallback={
                    <div className="center-container">
                      <div
                        className="spinner-border text-primary"
                        role="status"
                      >
                        <span className="sr-only">Loading...</span>
                      </div>
                    </div>
                  }
                >
                  <PlayersController darkMode={darkMode} />
                </Suspense>
              }
            >
              {/** /admin/players/preview */}
              <Route
                path="/admin/players/preview"
                element={
                  <Suspense
                    fallback={
                      <div className="center-container">
                        <div
                          className="spinner-border text-primary"
                          role="status"
                        >
                          <span className="sr-only">Loading...</span>
                        </div>
                      </div>
                    }
                  >
                    <ViewPlayers darkMode={darkMode} />
                  </Suspense>
                }
              />
              {/** /admin/players/add_player */}
              <Route
                path="/admin/players/add_player"
                element={
                  <Suspense
                    fallback={
                      <div className="center-container">
                        <div
                          className="spinner-border text-primary"
                          role="status"
                        >
                          <span className="sr-only">Loading...</span>
                        </div>
                      </div>
                    }
                  >
                    <AddPlayer darkMode={darkMode} />
                  </Suspense>
                }
              />
              {/** /admin/players/:id */}
              <Route
                path="/admin/players/:id"
                element={
                  <Suspense
                    fallback={
                      <div className="center-container">
                        <div
                          className="spinner-border text-primary"
                          role="status"
                        >
                          <span className="sr-only">Loading...</span>
                        </div>
                      </div>
                    }
                  >
                    <PlayerProfile darkMode={darkMode} />
                  </Suspense>
                }
              />
            </Route>
            {/** /admin/squads */}
            <Route
              path="/admin/squads"
              element={
                <Suspense
                  fallback={
                    <div className="center-container">
                      <div
                        className="spinner-border text-primary"
                        role="status"
                      >
                        <span className="sr-only">Loading...</span>
                      </div>
                    </div>
                  }
                >
                  <SquadsController darkMode={darkMode} />
                </Suspense>
              }
            >
              {/** /admin/squads/preview */}
              <Route
                path="/admin/squads/preview"
                element={
                  <Suspense
                    fallback={
                      <div className="center-container">
                        <div
                          className="spinner-border text-primary"
                          role="status"
                        >
                          <span className="sr-only">Loading...</span>
                        </div>
                      </div>
                    }
                  >
                    <ViewSquads darkMode={darkMode} />
                  </Suspense>
                }
              />
              {/** /admin/squads/add_squad */}
              <Route
                path="/admin/squads/add_squad"
                element={
                  <Suspense
                    fallback={
                      <div className="center-container">
                        <div
                          className="spinner-border text-primary"
                          role="status"
                        >
                          <span className="sr-only">Loading...</span>
                        </div>
                      </div>
                    }
                  >
                    <AddSquad darkMode={darkMode} />
                  </Suspense>
                }
              />
              {/** /admin/squads/:id */}
              <Route
                path="/admin/squads/:id"
                element={
                  <Suspense
                    fallback={
                      <div className="center-container">
                        <div
                          className="spinner-border text-primary"
                          role="status"
                        >
                          <span className="sr-only">Loading...</span>
                        </div>
                      </div>
                    }
                  >
                    <SquadDetails darkMode={darkMode} />
                  </Suspense>
                }
              />
            </Route>
          </Route>
          {/*** Coach Path - "..domain.../coach/your_path" ***/}
          <Route
            path="/coach"
            element={
              <Suspense
                fallback={
                  <div className="center-container">
                    <div className="spinner-border text-primary" role="status">
                      <span className="sr-only">Loading...</span>
                    </div>
                  </div>
                }
              >
                {" "}
                <PrivateRoute
                  allowedRoles={["Coach"]}
                  userRole={userDetailes.role}
                >
                  <Coach darkMode={darkMode} />
                </PrivateRoute>
              </Suspense>
            }
          >
            {/** /coach/home */}
            <Route
              path="/coach/home"
              element={
                <Suspense
                  fallback={
                    <div className="center-container">
                      <div
                        className="spinner-border text-primary"
                        role="status"
                      >
                        <span className="sr-only">Loading...</span>
                      </div>
                    </div>
                  }
                >
                  <CoachDashboard darkMode={darkMode} />
                </Suspense>
              }
            />
          </Route>
          {/* Catch-all for unauthorized access */}
          <Route
            path="*"
            element={
              <Suspense
                fallback={
                  <div className="center-container">
                    <div
                      className="spinner-border text-primary d-flex justify-content-center align-items-center"
                      role="status"
                    >
                      <span className="sr-only">Loading...</span>
                    </div>
                  </div>
                }
              >
                <NotFoundPath />
              </Suspense>
            }
          />{" "}
        </Routes>
      </div>
    </>
  );
}
