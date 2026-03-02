import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import TV from "./pages/TV";
import Landing from "./pages/Landing";
import Tracking28 from "./pages/Tracking28";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tv" element={<TV />} />
        <Route path="/landing" element={<Landing />} />
        <Route path="/28tracking" element={<Tracking28 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
