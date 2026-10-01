import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import Dashboard from "./pages/Dashboard/Dashboard";
import Profile from "./pages/Profile/Profile";
import NotFound from "./pages/NotFound/NotFound";
import WeatherTest from "./pages/WeatherTest/WeatherTest";

import DiseaseDetection from "./pages/DiseaseDetection/DiseaseDetection";
import DiseaseHistory from "./pages/DiseaseDetection/DiseaseHistory";
import DiseaseHistoryDetail from "./pages/DiseaseDetection/DiseaseHistoryDetail";

import GovernmentSchemes from "./pages/GovernmentSchemes/GovernmentSchemes";
import GovernmentSchemeDetails from "./pages/GovernmentSchemes/GovernmentSchemeDetails";

import FarmingExpenses from "./pages/FarmingExpenses/FarmingExpenses";

import CropAdvice from "./pages/CropAdvice/CropAdvice";

import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";


function App() {
  return (
    <Routes>

      {/* =========================
          PUBLIC ROUTES
      ========================= */}

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/signup"
        element={<Signup />}
      />


      {/* =========================
          PROTECTED ROUTES
      ========================= */}

      <Route element={<ProtectedRoute />}>

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />


        {/* =========================
            DISEASE DETECTION
        ========================= */}

        <Route
          path="/disease-detection"
          element={<DiseaseDetection />}
        />

        <Route
          path="/disease-history"
          element={<DiseaseHistory />}
        />

        <Route
          path="/disease-history/detail"
          element={<DiseaseHistoryDetail />}
        />


        {/* =========================
            GOVERNMENT SCHEMES
        ========================= */}

        <Route
          path="/government-schemes"
          element={<GovernmentSchemes />}
        />

        <Route
          path="/government-schemes/:id"
          element={<GovernmentSchemeDetails />}
        />

      <Route path="/crop-advice" element={<CropAdvice />}/>

      <Route path="/farming-expenses" element={<FarmingExpenses />}/>


      </Route>



      {/* =========================
          OTHER ROUTES
      ========================= */}

      <Route
        path="/weather-test"
        element={<WeatherTest />}
      />


      {/* =========================
          NOT FOUND
      ========================= */}

      <Route
        path="*"
        element={<NotFound />}
      />

    </Routes>
  );
}


export default App;