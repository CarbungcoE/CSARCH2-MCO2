
import { useState } from "react";
import {
  BarChart3,
  Database,
  Cpu,
  Activity,
  List,
  Play,
  CheckCircle2,
  XCircle,
} from "lucide-react";

function Results() {
  const [traceView, setTraceView] = useState<"step" | "final">("step");

  return (
    <div className="results-page">
      <div className="page-heading">
        <div>
          <h1>Simulation Results</h1>
          <p>Review cache performance and access behavior.</p>
        </div>
      </div>

      {/* Simulation Overview */}
      <section className="panel results-overview">
        <div className="panel-heading">
          <div className="panel-icon">
            <BarChart3 size={20} />
          </div>
          <div>
            <h2>Simulation Overview</h2>
            <p>Key performance metrics from the simulation.</p>
          </div>
        </div>

        <div className="results-stats">
          <div className="stat-card">
            <div className="stat-heading">
              <div className="stat-icon">
                <Database size={20} />
              </div>
              <span>Total Accesses</span>
            </div>
            <strong>—</strong>
          </div>

          <div className="stat-card">
            <div className="stat-heading">
              <div className="stat-icon">
                <CheckCircle2 size={20} />
              </div>
              <span>Cache Hits</span>
            </div>
            <strong>—</strong>
          </div>

          <div className="stat-card">
            <div className="stat-heading">
              <div className="stat-icon">
                <XCircle size={20} />
              </div>
              <span>Cache Misses</span>
            </div>
            <strong>—</strong>
          </div>

          <div className="stat-card">
            <div className="stat-heading">
              <div className="stat-icon">
                <Activity size={20} />
              </div>
              <span>Hit Rate</span>
            </div>
            <strong>—</strong>
          </div>
        </div>
      </section>

      {/* Cache Snapshot */}
      <section className="panel cache-snapshot">
        <div className="panel-heading">
          <div className="panel-icon">
            <Cpu size={20} />
          </div>
          <div>
            <h2>Cache Snapshot</h2>
            <p>Current contents of the cache after the simulation.</p>
          </div>
        </div>

        <div className="results-empty">
          <Database size={28} />
          <strong>No cache data available</strong>
          <p>Run a simulation to display the cache contents.</p>
        </div>
      </section>

      {/* Access Trace and Simulation Log */}
      <div className="results-bottom-grid">
        <section className="panel access-trace">
          <div className="results-section-heading">
            <div className="panel-heading">
              <div className="panel-icon">
                <Play size={20} />
              </div>
              <div>
                <h2>Access Trace</h2>
                <p>Visualize the cache state for each memory access.</p>
              </div>
            </div>

            <div className="trace-toggle">
              <button
                className={traceView === "step" ? "active" : ""}
                onClick={() => setTraceView("step")}
              >
                Step-by-Step
              </button>

              <button
                className={traceView === "final" ? "active" : ""}
                onClick={() => setTraceView("final")}
              >
                Final Snapshot
              </button>
            </div>
          </div>

          <div className="results-empty trace-empty">
            <Play size={28} />
            <strong>
              {traceView === "step"
                ? "Access Trace Visualization"
                : "Final Cache Snapshot"}
            </strong>
            <p>Run a simulation to view the cache behavior.</p>
          </div>
        </section>

        <section className="panel simulation-log">
          <div className="panel-heading">
            <div className="panel-icon">
              <List size={20} />
            </div>
            <div>
              <h2>Simulation Log</h2>
              <p>Detailed record of each memory access.</p>
            </div>
          </div>

          <div className="log-table-wrapper">
            <table className="log-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Memory Block</th>
                  <th>Result</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td colSpan={4} className="empty-log">
                    No simulation records available.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Results;
