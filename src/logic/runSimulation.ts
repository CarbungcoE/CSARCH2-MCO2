
import type { SimulationConfig } from "../pages/Simulation";
import {
    generateSequentialAccesses, // 2n -> 0 1 2 3 4 5 6 7 0 1 2 3 4 5 6 7
    generateMidRepeatAccesses,  //       0 1 2 3,0 1 2 3 4 5 6 7,3 2 1 0, 7 6 5 4 3 2 1 0
    generateRandomAccesses      //       random
} from "./testCases";

// FOR STEP-BY-STEP, access it using "history" var
interface SimulationStep {
    step: number;
    address: number;
    hit: boolean;
    evictedBlock: number | null;
    accessTime: number;

    cacheState: (number | null)[]; // Physical cache slots
    replacementOrder: number[];   // Ordered from LRU to MRU
}

// Identifies the block to evict and its physical cache slot.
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

    accesses: number[]; // result of the generate access sequence, can remove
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
    finalReplacementOrder: number[]; // <== for the STEP-BY-STEP!!!

    history: SimulationStep[];
}

// Returns the generated memory access sequence
function generateAccessSequence(
    testCase: SimulationConfig["testCase"],
    n: number
): number[] {
    switch (testCase) {
        case "sequential":
            return generateSequentialAccesses(n);

        case "mid-repeat":
            return generateMidRepeatAccesses(n);

        case "random":
            return generateRandomAccesses();
    }
}

// Converts the input string to a number. Default if empty.
function parseAccessTime(value: string, defaultValue: number): number {
    if (value.trim() === "") return defaultValue;

    const parsedValue = Number(value);

    if (!Number.isFinite(parsedValue) || parsedValue < 0)
        throw new RangeError("Access time must be a non-negative number.");

    return parsedValue;
}

// Returns the block and physical slot to evict
function getBlockToEvict(
    cache: Map<number, number>,
    replacementPolicy: SimulationConfig["replacementPolicy"]
): EvictionCandidate | undefined {

    if (replacementPolicy === "LRU") {
        // Get least recently used block (first Map entry)
        const oldestEntry = cache.entries().next();

        if (!oldestEntry.done) {
            return {
                address: oldestEntry.value[0],
                slotIndex: oldestEntry.value[1]
            };
        }
        return undefined;
    }

    // Get most recently used block (last Map entry)
    let mostRecentEntry: EvictionCandidate | undefined;

    for (const [address, slotIndex] of cache) {
        mostRecentEntry = {
            address,
            slotIndex
        };
    }
    return mostRecentEntry;
}

// Returns the current replacement order from LRU to MRU
function getReplacementOrder(cache: Map<number, number>): number[] {
    return Array.from(cache.keys());
}

export function runSimulation({
    blockSize,
    numBlocks,
    replacementPolicy,
    readPolicy,
    testCase,
    cacheAccessTime,
    memoryAccessTime
}: SimulationConfig): SimulationResult | undefined {

    // Return if the user hasn't selected a read policy
    if (readPolicy === "") return;

    // Validate the cache configuration
    if (!Number.isInteger(blockSize) || blockSize <= 0)
        throw new RangeError("Block size must be a positive integer.");

    if (!Number.isInteger(numBlocks) || numBlocks <= 0)
        throw new RangeError("Number of cache blocks must be a positive integer.");

    // Use default access times if the inputs are empty
    const cacheTime = parseAccessTime(cacheAccessTime, 1);
    const memoryTime = parseAccessTime(memoryAccessTime, 10);

    const memorySize = 1024;
    const n = numBlocks; 

    const accesses = generateAccessSequence(testCase, n);

    // Physical cache slots.
    // Every position starts empty.
    const cacheSlots: (number | null)[] = Array(numBlocks).fill(null);

    // Map stores:
    // Key   = memory block address
    // Value = physical cache slot index
    //
    // Map insertion order represents LRU (first) to MRU (last)
    const cache = new Map<number, number>();

    let hits = 0;
    let misses = 0;

    let totalCacheAccessTime = 0;
    let totalMemoryAccessTime = 0;

    const history: SimulationStep[] = [];

    // Process every memory access
    for (let i = 0; i < accesses.length; i++) {
        const address = accesses[i];

        if (address < 0 || address >= memorySize)
            throw new RangeError(`Memory block ${address} is outside the valid range 0-${memorySize - 1}.`);

        let hit = false;
        let evictedBlock: number | null = null;

        // Every access requires a cache lookup
        let accessTime = cacheTime;
        totalCacheAccessTime += cacheTime;

        if (cache.has(address)) {
            // CACHE HIT
            hit = true;
            hits++;

            // Get the block's existing physical slot
            const slotIndex = cache.get(address);

            if (slotIndex === undefined)
                throw new Error("Cached block has no assigned slot.");

            // Move the accessed block to the MRU position
            // Its physical cache slot does not change
            cache.delete(address);
            cache.set(address, slotIndex);

        } else {
            // CACHE MISS
            misses++;

            if (readPolicy === "load-through") {
                // Load-through: requested word is forwarded directly from main memory
                // while the block is loaded into the cache
                accessTime += memoryTime;
                totalMemoryAccessTime += memoryTime;
            } else {
                // Non-load-through: entire block is loaded from main memory into cache,
                // then the requested word is read from the cache
                const blockMemoryTime = blockSize * memoryTime;
                accessTime += blockMemoryTime + cacheTime;
                totalMemoryAccessTime += blockMemoryTime;
                totalCacheAccessTime += cacheTime;
            }

            // Insert the missed block into the cache
            // Find the first available physical cache slot
            let slotIndex = cacheSlots.indexOf(null);

            // If no empty slot exists, evict a block
            if (slotIndex === -1) {
                const blockToEvict = getBlockToEvict(
                    cache,
                    replacementPolicy
                );

                if (blockToEvict === undefined)
                    throw new Error("Unable to find a block to evict.");

                evictedBlock = blockToEvict.address;

                // Reuse the evicted block's physical slot
                slotIndex = blockToEvict.slotIndex;
                cache.delete(blockToEvict.address);
            }

            // Place the requested block in the selected physical slot
            cacheSlots[slotIndex] = address;

            // Insert it as the most recently used block
            cache.set(address, slotIndex);
        }

        // Record the physical cache layout and replacement order
        history.push({
            step: i + 1,
            address,
            hit,
            evictedBlock,
            accessTime,
            cacheState: [...cacheSlots],
            replacementOrder: getReplacementOrder(cache)
        });
    }

    const totalAccesses = accesses.length;

    const totalAccessTime = totalCacheAccessTime + totalMemoryAccessTime;

    const hitRate = totalAccesses > 0
        ? (hits / totalAccesses) * 100
        : 0;

    const missRate = totalAccesses > 0
        ? (misses / totalAccesses) * 100
        : 0;

    const averageAccessTime = totalAccesses > 0
        ? totalAccessTime / totalAccesses
        : 0;

    return {
        config: {
            blockSize,
            numBlocks,
            replacementPolicy,
            readPolicy,
            testCase,
            cacheAccessTime: cacheTime,
            memoryAccessTime: memoryTime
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

        history
    };
}
