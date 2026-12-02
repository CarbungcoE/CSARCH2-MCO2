import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Simulation from "./pages/Simulation";
import { runSimulation } from "./logic/runSimulation";
import Results from "./pages/Results";
import "./App.css";

type Page = "simulation" | "results";

function App() {
  const [activePage, setActivePage] = useState<Page>("simulation");

  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} onNavigate={setActivePage}/>

      <main className="main-content">
        <Header activePage={activePage}/>

        <div className="page-content">
          {activePage === "simulation" ? (
            <Simulation onSubmit={runSimulation}/>
          ) : (
            <Results />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
