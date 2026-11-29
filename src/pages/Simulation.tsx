import { Settings2, Database, Play, RotateCcw, ListOrdered, } from "lucide-react";

function Simulation() {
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
              <select defaultValue="2">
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
              <select defaultValue="4">
                <option value="4">4 blocks</option>
                <option value="8">8 blocks</option>
                <option value="16">16 blocks</option>
                <option value="32">32 blocks</option>
                <option value="64">64 blocks</option>
              </select>
            </label>

            <label>
              <span>Replacement Policy</span>
              <select defaultValue="LRU">
                <option value="LRU">LRU</option>
                <option value="MRU">MRU</option>
              </select>
            </label>

            <label>
              <span>Read Policy</span>
              <select defaultValue="">
                <option value="" disabled>Select read policy</option>
                <option value="non-load-through">Non-load-through</option>
                <option value="load-through">Load-through</option>
              </select>
            </label>
          </div>

          <div className="memory-info">
            <Database size={17} />
            <span>Main Memory: <strong>1024 blocks</strong></span>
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
              <input
                type="radio"
                name="test-case"
                value="sequential"
                defaultChecked
              />
              <div>
                <strong>Sequential Access</strong>
                <p>Access up to 2n blocks, then repeat the sequence twice.</p>
              </div>
            </label>

            <label className="test-case-option">
              <input type="radio" name="test-case" value="mid-repeat"/>
              <div>
                <strong>Mid-Repeat Access</strong>
                <p>Access the first n blocks, expand to 2n, then repeat and reverse.</p>
              </div>
            </label>

            <label className="test-case-option">
              <input type="radio" name="test-case" value="random"/>
              <div>
                <strong>Random Access</strong>
                <p>Generate 64 accesses within the 0–1023 memory block range.</p>
              </div>
            </label>
          </div>
        </section>
      </div>

      <section className="panel custom-access-panel">
        <div className="panel-heading">
          <div className="panel-icon">
            <Database size={20} />
          </div>
          <div>
            <h2>Custom Memory Block Accesses</h2>
            <p>Define your own memory access sequence.</p>
          </div>
        </div>

        <div className="custom-access">
          <label htmlFor="custom-access-input">
            <strong>Memory Block Addresses</strong>
            <span>
              Enter the block addresses you want to access, separated by commas.
            </span>
          </label>

          <textarea id="custom-access-input" placeholder="e.g. 0, 1, 2, 3, 5, 8, 13, 21" rows={3}/>

          <p className="input-hint">Valid block addresses: 0–1023</p>
        </div>
      </section>

      <section className="panel simulation-controls">
        <div>
          <h2>Simulation Controls</h2>
          <p>Start or reset the simulation.</p>
        </div>

        <div className="control-buttons">
          <button className="secondary-button" disabled>
            <RotateCcw size={17} /> Reset
          </button>
          <button className="primary-button" disabled>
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
