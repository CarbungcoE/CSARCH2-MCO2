import { Settings2, Database, Play, RotateCcw, ListOrdered, Clock, } from "lucide-react";
import { useState } from "react";

type ReplacementPolicy = "LRU" | "MRU";
type ReadPolicy = "" | "non-load-through" | "load-through";
type TestCase = "sequential" | "mid-repeat" | "random";

interface SimulationConfig {
  blockSize: number;
  numBlocks: number;
  replacementPolicy: ReplacementPolicy;
  readPolicy: ReadPolicy;
  testCase: TestCase;
  cacheAccessTime: string;
  memoryAccessTime: string;
}

interface SimulationProps {
  onSubmit: (config: SimulationConfig) => void;
}

function Simulation({ onSubmit }: SimulationProps) {
  // Configuration variables
  const [blockSize, setBlockSize] = useState<number>(2);
  const [numBlocks, setNumBlocks] = useState<number>(4);
  const [replacementPolicy, setReplacementPolicy] =
    useState<ReplacementPolicy>("LRU");
  const [readPolicy, setReadPolicy] = useState<ReadPolicy>("");
  const [testCase, setTestCase] = useState<TestCase>("sequential");

  // Memory timing inputs 
  const [cacheAccessTime, setCacheAccessTime] = useState<string>("");
  const [memoryAccessTime, setMemoryAccessTime] = useState<string>("");
  const [error, setError] = useState<string>("");

  function handleBlockSizeChange(e: React.ChangeEvent<HTMLSelectElement>) {
    setBlockSize(Number(e.target.value));
  }

  function handleNumBlocksChange(e: React.ChangeEvent<HTMLSelectElement>) {
    setNumBlocks(Number(e.target.value));
  }

  function handleReplacementPolicyChange(
    e: React.ChangeEvent<HTMLSelectElement>
  ) {
    setReplacementPolicy(e.target.value as ReplacementPolicy);
  }

  function handleReadPolicyChange(e: React.ChangeEvent<HTMLSelectElement>) {
    setReadPolicy(e.target.value as ReadPolicy);
  }

  function handleTestCaseChange(e: React.ChangeEvent<HTMLInputElement>) {
    setTestCase(e.target.value as TestCase);
  }

  function handleReset() {
    setBlockSize(2);
    setNumBlocks(4);
    setReplacementPolicy("LRU");
    setReadPolicy("");
    setTestCase("sequential");
    setCacheAccessTime("");
    setMemoryAccessTime("");
    setError("");
  }

  function handleRunSimulation() {
    if (readPolicy === "") {
      setError("Please select a read policy.");
      return;
    }

    try {
      setError("");
      const config = { blockSize, numBlocks, replacementPolicy, readPolicy, testCase, cacheAccessTime, memoryAccessTime };
      onSubmit(config);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to run simulation.");
    }
  }

  return (
    <div className="simulation-page">
      <div className="page-heading">
        <div>
          <h1>Cache Simulation</h1>
          <p>Configure your cache settings and select a test case.</p>
        </div>
      </div>

      <div className="configuration-grid">
        <section className="panel">
          <div className="panel-heading">
            <div className="panel-icon">
              <Settings2 size={20} />
            </div>
            <div>
              <h2>Cache Configuration</h2>
              <p>Set the parameters for your cache.</p>
            </div>
          </div>

          <div className="form-grid">
            <label>
              <span>Block Size (words)</span>
              <select name="blockSize" value={blockSize} onChange={handleBlockSizeChange}>
                <option value="2">2 words</option>
                <option value="4">4 words</option>
                <option value="8">8 words</option>
                <option value="16">16 words</option>
                <option value="32">32 words</option>
                <option value="64">64 words</option>
              </select>
            </label>

            <label>
              <span>Number of Cache Blocks</span>
              <select name="numBlocks" value={numBlocks} onChange={handleNumBlocksChange}>
                <option value="4">4 blocks</option>
                <option value="8">8 blocks</option>
                <option value="16">16 blocks</option>
                <option value="32">32 blocks</option>
                <option value="64">64 blocks</option>
              </select>
            </label>

            <label>
              <span>Replacement Policy</span>
              <select name="replacementPolicy" value={replacementPolicy} onChange={handleReplacementPolicyChange}>
                <option value="LRU">LRU</option>
                <option value="MRU">MRU</option>
              </select>
            </label>

            <label>
              <span>Read Policy</span>
              <select name="readPolicy" value={readPolicy} onChange={handleReadPolicyChange}>
                <option value="" disabled>
                  Select read policy
                </option>
                <option value="non-load-through">Non-load-through</option>
                <option value="load-through">Load-through</option>
              </select>
            </label>
          </div>

          <div className="timing-configuration">
            <div className="panel-heading">
              <div className="panel-icon">
                <Clock size={20} />
              </div>
              <div>
                <h2>Memory Timing Parameters</h2>
                <p>Set the access time for cache and main memory.</p>
              </div>
            </div>

            <div className="form-grid">
              <label>
                <span>Cache Access Time (ns)</span>
                <input type="number" name="cacheAccessTime" min="0" step="any" placeholder="Enter cache access time" value={cacheAccessTime}
                  onChange={(e) => setCacheAccessTime(e.target.value)}
                />
              </label>

              <label>
                <span>Main Memory Access Time (ns)</span>
                <input type="number" name="memoryAccessTime" min="0" step="any" placeholder="Enter memory access time" value={memoryAccessTime}
                  onChange={(e) => setMemoryAccessTime(e.target.value)}
                />
              </label>
            </div>
          </div>

          <div className="memory-info">
            <Database size={17} />
            <span>
              Main Memory: <strong>1024 blocks</strong>
            </span>
            <span className="fixed-label">Fixed</span>
          </div>
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div className="panel-icon">
              <ListOrdered size={20} />
            </div>
            <div>
              <h2>Test Case</h2>
              <p>Choose an access pattern to test.</p>
            </div>
          </div>

          <div className="test-case-list">
            <label className="test-case-option">
              <input type="radio" name="test-case" value="sequential"  checked={testCase === "sequential"} onChange={handleTestCaseChange}/>
              <div>
                <strong>Sequential Access</strong>
                <p>
                  Access up to 2n blocks, then repeat the sequence twice.
                </p>
              </div>
            </label>

            <label className="test-case-option">
              <input type="radio" name="test-case" value="mid-repeat" checked={testCase === "mid-repeat"} onChange={handleTestCaseChange}/>
              <div>
                <strong>Mid-Repeat Access</strong>
                <p>
                  Access the first n blocks, expand to 2n, then repeat and
                  reverse.
                </p>
              </div>
            </label>

            <label className="test-case-option">
              <input type="radio" name="test-case" value="random" checked={testCase === "random"} onChange={handleTestCaseChange}/>
              <div>
                <strong>Random Access</strong>
                <p>
                  Generate 64 accesses within the 0–1023 memory block range.
                </p>
              </div>
            </label>
          </div>
        </section>
      </div>

      <section className="panel simulation-controls">
        <div>
          <h2>Simulation Controls</h2>
          <p>Start or reset the simulation.</p>
          {error && <p style={{ color: "#dc2626", marginTop: "6px", fontSize: "13px" }}>{error}</p>}
        </div>

        <div className="control-buttons">
          <button type="button" className="secondary-button" onClick={handleReset}>
            <RotateCcw size={17} /> Reset
          </button>
          <button
            type="button"
            className="primary-button"
            onClick={handleRunSimulation}
            disabled={readPolicy === ""}
          >
            <Play size={17} /> Run Simulation
          </button>
        </div>
      </section>

      <div className="simulation-placeholder">
        <h2>Simulation Preview</h2>
        <p>Place here</p>
      </div>
    </div>
  );
}

export default Simulation;
export type { SimulationConfig };
