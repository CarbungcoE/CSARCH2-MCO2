
import type { SimulationConfig } from "../pages/Simulation";

import {
    generateSequentialAccesses,
    generateMidRepeatAccesses,
    generateRandomAccesses,
} from "./testCases";

interface SimulationStep {
    step: number;
    address: number;
    hit: boolean;
    evictedBlock: number | null;
    accessTime: number;
    cacheState: (number | null)[];
    replacementOrder: number[];
}

interface EvictionCandidate {
    address: number;
    slotIndex: number;
}

export interface SimulationResult {
    config: {
        blockSize: number;
        numBlocks: number;
        replacementPolicy: SimulationConfig["replacementPolicy"];
        readPolicy: Exclude<SimulationConfig["readPolicy"], "">;
        testCase: SimulationConfig["testCase"];
        cacheAccessTime: number;
        memoryAccessTime: number;
    };

    accesses: number[];
    totalAccesses: number;
    hits: number;
    misses: number;
    hitRate: number;
    missRate: number;

    totalCacheAccessTime: number;
    totalMemoryAccessTime: number;
    totalAccessTime: number;
    averageAccessTime: number;

    finalCacheState: (number | null)[];
    finalReplacementOrder: number[];

    history: SimulationStep[];
}

// Generate the access sequence based on the selected test case.
function generateAccessSequence(
    testCase: SimulationConfig["testCase"],
    numBlocks: number
): number[] {
    switch (testCase) {
        case "sequential":
            return generateSequentialAccesses(numBlocks);

        case "mid-repeat":
            return generateMidRepeatAccesses(numBlocks);

        case "random":
            return generateRandomAccesses();

        default:
            throw new Error("Invalid test case.");
    }
}

// Convert timing input into a valid number.
function parseAccessTime(
    value: string,
    defaultValue: number
): number {
    if (value.trim() === "") {
        return defaultValue;
    }

    const parsedValue = Number(value);

    if (!Number.isFinite(parsedValue) || parsedValue < 0) {
        throw new Error("Access times must be valid non-negative numbers.");
    }

    return parsedValue;
}

// Select which cache block should be evicted.
function getBlockToEvict(
    cache: Map<number, number>,
    replacementPolicy: SimulationConfig["replacementPolicy"]
): EvictionCandidate | undefined {
    const entries = Array.from(cache.entries());

    if (entries.length === 0) {
        return undefined;
    }

    let selectedEntry: [number, number];

    if (replacementPolicy === "LRU") {
        // The first entry is the least recently used.
        selectedEntry = entries[0];
    } else {
        // The last entry is the most recently used.
        selectedEntry = entries[entries.length - 1];
    }

    return {
        address: selectedEntry[0],
        slotIndex: selectedEntry[1],
    };
}

// Get the current replacement order.
function getReplacementOrder(
    cache: Map<number, number>
): number[] {
    return Array.from(cache.keys());
}

// Main cache simulation function.
export function runSimulation({
    blockSize,
    numBlocks,
    replacementPolicy,
    readPolicy,
    testCase,
    cacheAccessTime,
    memoryAccessTime,
}: SimulationConfig): SimulationResult | undefined {

    // A read policy must be selected before running.
    if (readPolicy === "") {
        return undefined;
    }

    if (
        !Number.isInteger(blockSize) ||
        blockSize <= 0 ||
        !Number.isInteger(numBlocks) ||
        numBlocks <= 0
    ) {
        throw new Error("Block size and cache blocks must be positive integers.");
    }

    // Default timing values:
    // Cache access = 1 ns
    // Main memory access = 10 ns
    const cacheTime = parseAccessTime(cacheAccessTime, 1);
    const memoryTime = parseAccessTime(memoryAccessTime, 10);

    // Main memory contains 1024 blocks.
    const memorySize = 1024;

    // Generate the memory access sequence.
    const accesses = generateAccessSequence(testCase, numBlocks);

    // Physical cache slots.
    const cacheSlots: (number | null)[] =
        Array(numBlocks).fill(null);

    // Map stores:
    // Key = memory block address
    // Value = physical cache slot
    //
    // Map insertion order:
    // First = LRU
    // Last = MRU
    const cache = new Map<number, number>();

    let hits = 0;
    let misses = 0;

    let totalCacheAccessTime = 0;
    let totalMemoryAccessTime = 0;

    const history: SimulationStep[] = [];

    // Process every memory access.
    for (let i = 0; i < accesses.length; i++) {
        const address = accesses[i];

        if (address < 0 || address >= memorySize) {
            throw new Error(`Invalid memory block address: ${address}`);
        }

        let hit = false;
        let evictedBlock: number | null = null;

        // Every access first checks the cache.
        let accessTime = cacheTime;
        totalCacheAccessTime += cacheTime;

        if (cache.has(address)) {
            // CACHE HIT
            hit = true;
            hits++;

            // Move the accessed block to the MRU position.
            const slotIndex = cache.get(address)!;

            cache.delete(address);
            cache.set(address, slotIndex);

        } else {
            // CACHE MISS
            misses++;

            // Access main memory.
            accessTime += memoryTime;
            totalMemoryAccessTime += memoryTime;

            // Both read policies fill the cache after a miss.

            // Find an empty cache slot.
            let slotIndex = cacheSlots.indexOf(null);

            // If the cache is full, evict a block.
            if (slotIndex === -1) {
                const blockToEvict = getBlockToEvict(
                    cache,
                    replacementPolicy
                );

                if (!blockToEvict) {
                    throw new Error("Unable to find a block to evict.");
                }

                evictedBlock = blockToEvict.address;
                slotIndex = blockToEvict.slotIndex;

                // Remove the evicted block.
                cache.delete(blockToEvict.address);
            }

            // Load the requested block into the cache.
            cacheSlots[slotIndex] = address;

            // Newly loaded block becomes the MRU block.
            cache.set(address, slotIndex);
        }

        // Record the state after each memory access.
        history.push({
            step: i + 1,
            address,
            hit,
            evictedBlock,
            accessTime,
            cacheState: [...cacheSlots],
            replacementOrder: getReplacementOrder(cache),
        });
    }

    // Calculate simulation metrics.
    const totalAccesses = accesses.length;

    const hitRate =
        totalAccesses > 0
            ? (hits / totalAccesses) * 100
            : 0;

    const missRate =
        totalAccesses > 0
            ? (misses / totalAccesses) * 100
            : 0;

    const totalAccessTime =
        totalCacheAccessTime + totalMemoryAccessTime;

    const averageAccessTime =
        totalAccesses > 0
            ? totalAccessTime / totalAccesses
            : 0;

    // Return all simulation results.
    return {
        config: {
            blockSize,
            numBlocks,
            replacementPolicy,
            readPolicy,
            testCase,
            cacheAccessTime: cacheTime,
            memoryAccessTime: memoryTime,
        },

        accesses,
        totalAccesses,
        hits,
        misses,
        hitRate,
        missRate,

        totalCacheAccessTime,
        totalMemoryAccessTime,
        totalAccessTime,
        averageAccessTime,

        finalCacheState: [...cacheSlots],
        finalReplacementOrder: getReplacementOrder(cache),

        history,
    };
}
