import { Cpu, LayoutDashboard, BarChart3, } from "lucide-react";

type SidebarProps = {
  activePage: "simulation" | "results";
  onNavigate: (page: "simulation" | "results") => void;
};

function Sidebar({ activePage, onNavigate }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="brand">

        <div className="brand-icon">
          <Cpu size={24} />
        </div>

        <div>
          <h2>Machine 6</h2>
          <span>CSARCH2 MCO2</span>
        </div>

      </div>

      <div className="sidebar-label">WORKSPACE</div>

      <button className={`nav-item ${activePage === "simulation" ? "active" : ""}`} onClick={() => onNavigate("simulation")}>
        <LayoutDashboard size={19} />
        <span>Simulation</span>
      </button>

      <button className={`nav-item ${activePage === "results" ? "active" : ""}`} onClick={() => onNavigate("results")}>
        <BarChart3 size={19} />
        <span>Results</span>
      </button>

      <div className="sidebar-bottom">
        <div className="sidebar-version">CSARCH2 · MCO2</div>
      </div>
    </aside>
  );
}

export default Sidebar;
