import type { SimulationConfig } from "../pages/Simulation";

export function runSimulation({
    blockSize,
    numBlocks,
    replacementPolicy,
    readPolicy,
    testCase
}: SimulationConfig) {

    if (readPolicy === "") return;
    
    const memorySize = 1024;

    // logic here
}

