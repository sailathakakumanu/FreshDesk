import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Tickets from "./pages/Tickets";
import Contacts from "./pages/Contacts";

function App() {
  return (
    <Router>
      <div>
        <h1>Freshdesk Clone</h1>

        <nav>
          <Link to="/">Tickets</Link> |{" "}
          <Link to="/contacts">Contacts</Link>
        </nav>

        <hr />

        <Routes>
          <Route path="/" element={<Tickets />} />
          <Route path="/contacts" element={<Contacts />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;