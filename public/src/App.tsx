import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import MapPage from "./pages/MapPage";
import ResultPanel from "./components/ResultPanel";
import AuthPage from './pages/AuthPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/map" element={<MapPage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/results" element={<ResultPanel />} />
    </Routes>
  );
}

export default App;
