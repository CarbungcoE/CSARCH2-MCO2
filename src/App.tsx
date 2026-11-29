
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Simulation from "./pages/Simulation";
import "./App.css";

type Page = "simulation" | "results";

function App() {
  const [activePage, setActivePage] = useState<Page>("simulation");

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="main-content">
        <Header activePage={activePage} />

        <div className="page-content">
          {activePage === "simulation" ? (
            <Simulation />
          ) : (
            <div>
              <h1>Simulation Results</h1>
              <p>Results and statistics will appear here.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
