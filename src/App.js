import React, { Profiler } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


import Home from "./main/Home"; // Import Home component



function App() {
  return (
    <Router>
      <Routes>
       
        <Route path="/" element={<Home />} />
        
        
      </Routes>
    </Router>
  );
}

export default App;