import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home, Picture, Card, Cake, Present } from "./components";
import { useState } from "react";
import LockScreen from "./components/LockScreen";
import "./index.css";

function App() {
const [unlocked, setUnlocked] = useState(false);

if (!unlocked) {
return <LockScreen onUnlock={() => setUnlocked(true)} />;
}

return ( <Router> <Routes>
<Route path="/" element={<Home />} />
<Route path="/pictures" element={<Picture />} />
<Route path="/card" element={<Card />} />
<Route path="/cake" element={<Cake />} />
<Route path="/present" element={<Present />} /> </Routes> </Router>
);
}

export default App;
