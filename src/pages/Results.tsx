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

import type { SimulationResult } from "../logic/runSimulation";

interface ResultsProps {
  result: SimulationResult | null;
}

function Results({ result }: ResultsProps) {
  const [traceView, setTraceView] = useState<"step" | "final">("step");

  if (!result) {
    return (
      <div className="results-page">
        <div className="page-heading">
          <div>
            <h1>Simulation Results</h1>
            <p>Review cache performance and access behavior.</p>
          </div>
        </div>

        <section className="panel results-empty">
          <Database size={28} />
          <strong>No simulation results available</strong>
          <p>Run a simulation to display the results.</p>
        </section>
      </div>
    );
  }

  const {
    config,
    totalAccesses,
    hits,
    misses,
    hitRate,
    missRate,
    totalCacheAccessTime,
    totalMemoryAccessTime,
    totalAccessTime,
    averageAccessTime,
    finalCacheState,
    finalReplacementOrder,
    history,
  } = result;

  return (
    <div className="results-page">
      <div className="page-heading">
        <div>
          <h1>Simulation Results</h1>
          <p>Review cache performance and access behavior.</p>
        </div>
      </div>

      {/* Simulation Configuration */}
      <section className="panel">
        <div className="panel-heading">
          <div className="panel-icon">
            <Cpu size={20} />
          </div>
          <div>
            <h2>Simulation Configuration</h2>
            <p>Settings used for this simulation.</p>
          </div>
        </div>

        <div className="results-stats">
          <div className="stat-card">
            <span>Replacement Policy</span>
            <strong>{config.replacementPolicy}</strong>
          </div>

          <div className="stat-card">
            <span>Read Policy</span>
            <strong>
              {config.readPolicy === "load-through"
                ? "Load-Through"
                : "Non-Load-Through"}
            </strong>
          </div>

          <div className="stat-card">
            <span>Test Case</span>
            <strong>{config.testCase}</strong>
          </div>

          <div className="stat-card">
            <span>Cache Capacity</span>
            <strong>{config.numBlocks} blocks</strong>
          </div>

          <div className="stat-card">
            <span>Block Size</span>
            <strong>{config.blockSize} words</strong>
          </div>

          <div className="stat-card">
            <span>Main Memory</span>
            <strong>1024 blocks</strong>
          </div>
        </div>
      </section>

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
            <strong>{totalAccesses}</strong>
          </div>

          <div className="stat-card">
            <div className="stat-heading">
              <div className="stat-icon">
                <CheckCircle2 size={20} />
              </div>
              <span>Cache Hits</span>
            </div>
            <strong>{hits}</strong>
          </div>

          <div className="stat-card">
            <div className="stat-heading">
              <div className="stat-icon">
                <XCircle size={20} />
              </div>
              <span>Cache Misses</span>
            </div>
            <strong>{misses}</strong>
          </div>

          <div className="stat-card">
            <div className="stat-heading">
              <div className="stat-icon">
                <Activity size={20} />
              </div>
              <span>Hit Rate</span>
            </div>
            <strong>{hitRate.toFixed(2)}%</strong>
          </div>

          <div className="stat-card">
            <div className="stat-heading">
              <div className="stat-icon">
                <Activity size={20} />
              </div>
              <span>Miss Rate</span>
            </div>
            <strong>{missRate.toFixed(2)}%</strong>
          </div>
        </div>
      </section>

      {/* Timing Results */}
      <section className="panel">
        <div className="panel-heading">
          <div className="panel-icon">
            <Activity size={20} />
          </div>
          <div>
            <h2>Access Timing</h2>
            <p>Timing measurements from the simulation.</p>
          </div>
        </div>

        <div className="results-stats">
          <div className="stat-card">
            <span>Total Cache Access Time</span>
            <strong>{totalCacheAccessTime.toFixed(2)} ns</strong>
          </div>

          <div className="stat-card">
            <span>Total Memory Access Time</span>
            <strong>{totalMemoryAccessTime.toFixed(2)} ns</strong>
          </div>

          <div className="stat-card">
            <span>Total Access Time</span>
            <strong>{totalAccessTime.toFixed(2)} ns</strong>
          </div>

          <div className="stat-card">
            <span>Average Memory Access Time</span>
            <strong>{averageAccessTime.toFixed(2)} ns</strong>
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
            <p>Final contents of the cache after the simulation.</p>
          </div>
        </div>

        <div className="results-stats">
          {finalCacheState.map((address, index) => (
            <div className="stat-card" key={index}>
              <span>Cache Slot {index}</span>
              <strong>
                {address === null ? "Empty" : `Block ${address}`}
              </strong>
            </div>
          ))}
        </div>

        <p>
          <strong>Replacement Order (LRU → MRU): </strong>
          {finalReplacementOrder.length > 0
            ? finalReplacementOrder.join(" → ")
            : "Empty"}
        </p>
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

          {traceView === "step" ? (
            <div className="access-trace-list">
              {history.map((step) => (
                <div className="stat-card" key={step.step}>
                  <div className="stat-heading">
                    <span>Access {step.step}</span>
                    <strong>
                      {step.hit ? "HIT" : "MISS"}
                    </strong>
                  </div>

                  <p>Memory Block: {step.address}</p>

                  <p>
                    Cache:{" "}
                    {step.cacheState
                      .map((block) =>
                        block === null ? "Empty" : block
                      )
                      .join(" | ")}
                  </p>

                  {step.evictedBlock !== null && (
                    <p>Evicted Block: {step.evictedBlock}</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="results-stats">
              {finalCacheState.map((address, index) => (
                <div className="stat-card" key={index}>
                  <span>Cache Slot {index}</span>
                  <strong>
                    {address === null ? "Empty" : `Block ${address}`}
                  </strong>
                </div>
              ))}
            </div>
          )}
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
                {history.map((step) => (
                  <tr key={step.step}>
                    <td>{step.step}</td>
                    <td>{step.address}</td>
                    <td>{step.hit ? "HIT" : "MISS"}</td>
                    <td>
                      {step.hit
                        ? "Cache access"
                        : step.evictedBlock !== null
                          ? `Evicted ${step.evictedBlock}, loaded ${step.address}`
                          : `Loaded ${step.address}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Results;
