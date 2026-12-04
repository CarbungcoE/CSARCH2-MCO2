import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Simulation, { type SimulationConfig } from "./pages/Simulation";
import { runSimulation, type SimulationResult } from "./logic/runSimulation";
import Results from "./pages/Results";
import "./App.css";

type Page = "simulation" | "results";

function App() {
  const [activePage, setActivePage] = useState<Page>("simulation");

  const [simulationResult, setSimulationResult] =
    useState<SimulationResult | null>(null);

  function handleRunSimulation(config: SimulationConfig) {
    try {
      const result = runSimulation(config);

      if (!result) {
        alert("Please select a read policy.");
        return;
      }

      setSimulationResult(result);
      setActivePage("results");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Simulation failed.");
    }
  }

  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <main className="main-content">
        <Header activePage={activePage} />

        <div className="page-content">
          {activePage === "simulation" ? (
            <Simulation onSubmit={handleRunSimulation} />
          ) : (
            <Results result={simulationResult} />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
