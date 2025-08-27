import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import {
  LandingPage,
  Signup,
  Login,
  Validate,
  Dashboard,
  Apointment,
  History,
  Profile,
  Logout,
} from "./pages/";
import { AuthProvider } from "./contexts";
import PrivateRoute from "./components/private-route";

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/validate" element={<Validate />} />
          <Route
            path="/dashboard"
            element={<PrivateRoute Component={<Dashboard />} />}
          />
          <Route
            path="/profile"
            element={<PrivateRoute Component={<Profile />} />}
          />
          <Route
            path="/appointment"
            element={<PrivateRoute Component={<Apointment />} />}
          />
          <Route
            path="/history"
            element={<PrivateRoute Component={<History />} />}
          />
          <Route path="/logout" element={<Logout />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App;
