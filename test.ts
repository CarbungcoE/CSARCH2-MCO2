import { runSimulation } from "./src/logic/runSimulation";

const config = {
    blockSize: 2,
    numBlocks: 4,
    replacementPolicy: "LRU" as const,
    readPolicy: "non-load-through" as const,
    testCase: "sequential" as const,
    cacheAccessTime: "1",
    memoryAccessTime: "10",
};

const result = runSimulation(config);

console.log("Total Accesses:", result?.totalAccesses);
console.log("Hits:", result?.hits);
console.log("Misses:", result?.misses);
console.log("Hit Rate:", result?.hitRate);
console.log("Miss Rate:", result?.missRate);
console.log("Final Cache:", result?.finalCacheState);
console.log("Replacement Order:", result?.finalReplacementOrder);

console.log("\nACCESS HISTORY:");

console.table(
    result?.history.map((step) => ({
        Step: step.step,
        Address: step.address,
        Result: step.hit ? "HIT" : "MISS",
        Evicted: step.evictedBlock ?? "-",
        Cache: step.cacheState.join(", "),
    }))
);
