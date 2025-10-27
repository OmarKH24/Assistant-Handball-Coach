import { lazy } from "react";

/*==========================================  Main Sections ===========*/
// Header
export const Header = lazy(() => import("../components/Sections/Header.jsx"));

// Main
export const Main = lazy(() => import("../components/Sections/Main.jsx"));

// Footer
export const Footer = lazy(() => import("../components/Sections/Footer.jsx"));

/*==========================================  Pages ===========*/
export const WelcomePage = lazy(() =>
  import("../Pages/WelcomePage/WelcomePage.jsx")
);
export const Admin = lazy(() => import("../Pages/AdminPage/Admin.jsx"));
export const Coach = lazy(() => import("../Pages/CoachPage/Coach.jsx"));
export const NotFoundPath = lazy(() => import("../Pages/Error/Error.jsx"));

/*==========================================  Componenets ===========*/
/* Spicial */
export const Navbar = lazy(() => import("../components/Navbar/Navbar.jsx"));
export const SubNavbar = lazy(() => import("../components/SubNavbar.jsx"));
export const PaginationNav = lazy(() =>
  import("../components/PaginationNav.jsx")
);
export const ModeButton = lazy(() => import("../components/ModeButton.jsx"));
export const FilterableDropdown = lazy(() =>
  import("../components/FilterableDropdown.jsx")
);
export const SearchBar = lazy(() => import("../components/SearchBar.jsx"));
export const BackBtn = lazy(() => import("../components/BackBtn.jsx"));
// =============================================================================================================================================================================================================================================================================================

/* All */
//* Training Sessions *//
// Controller
export const TrainingSessionsController = lazy(() =>
  import("../components/TrainingSessions/TrainingSessionsController.jsx")
);
// Preview
export const SessionsPreview = lazy(() =>
  import("../components/TrainingSessions/SessionsPreview/SessionsPreview.jsx")
);
// Session Details
export const SessionDetails = lazy(() =>
  import("../components/TrainingSessions/SessionDetails/SessionDetails.jsx")
);

//* Matches *//
// Controller
export const MatchesController = lazy(() =>
  import("../components/Matches/MatchesController.jsx")
);
// Preview
export const MatchesPreview = lazy(() =>
  import("../components/Matches/MatchesPreview/MatchesPreview.jsx")
);
// Match Details
export const MatchDetails = lazy(() =>
  import("../components/Matches/MatchDetails/MatchDetails.jsx")
);

// =============================================================================================================================================================================================================================================================================================
/* Admin */
// Dashboard //
export const AdminDashboard = lazy(() =>
  import("../components/Admin/AdminDashboard.jsx")
);
//* Players *//
// PlayersController
export const PlayersController = lazy(() =>
  import("../components/Admin/Players/PlayersController.jsx")
);
// ViewPlayers
export const ViewPlayers = lazy(() =>
  import("../components/Admin/Players/ViewPlayers/ViewPlayers.jsx")
);
// AddPlayer
export const AddPlayer = lazy(() =>
  import("../components/Admin/Players/AddPlayer/AddPlayer.jsx")
);
// PlayerProfile
export const PlayerProfile = lazy(() =>
  import("../components/Admin/Players/PlayerProfile/PlayerProfile.jsx")
);
//* Squads *//
// SquadsController
export const SquadsController = lazy(() =>
  import("../components/Admin/Squads/SquadsController.jsx")
);
// AddSquad
export const AddSquad = lazy(() =>
  import("../components/Admin/Squads/AddSquad/AddSquad.jsx")
);
// Squads Preview
export const ViewSquads = lazy(() =>
  import("../components/Admin/Squads/ViewSquads/ViewSquads.jsx")
);
// Squad Details
export const SquadDetails = lazy(() =>
  import("../components/Admin/Squads/SquadDetails/SquadDetails.jsx")
);
// =============================================================================================================================================================================================================================================================================================

/* Coach */
// Dashboard
export const CoachDashboard = lazy(() =>
  import("../components/Coach/CoachDashboard.jsx")
);
//* Coach_Training_Sessions *//
// Add New Session
export const AddSession = lazy(() =>
  import("../components/TrainingSessions/AddSession/AddSession.jsx")
);
//* Coach_Matches *//
// Add New Match
export const NewMatch = lazy(() =>
  import("../components/Matches/NewMatch/NewMatch.jsx")
);
