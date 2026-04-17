import { BrowserRouter as Router, Routes, Route }
from "react-router";

import Home from "./pages/Home";
import Nav from "./components/Nav";
import DragonBall from "./pages/DragonBall";
import PepinilloRick from "./pages/RickandMorty"

function App(){
  return (
    <>
     <Router>
      <Nav></Nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dragon" element={<DragonBall />} />
           <Route path="/RickAndMorty" element={<PepinilloRick />} />
        </Routes>
     </Router>
    
    </>
  )
}

export default App;