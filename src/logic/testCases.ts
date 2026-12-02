
/* Sequential Access */
export function generateSequentialAccesses(n: number): number[] {
  
    const sequence: number[] = [];

    for (let block = 0; block < 2 * n; block++) {
        sequence.push(block);
    }

    return [...sequence, ...sequence];
}

/* Mid-Repeat Access */
export function generateMidRepeatAccesses(n: number): number[] {

    const sequence: number[] = [];

    for (let i = 0; i < n; i++) {
        sequence.push(i);
    }

    for (let repeat = 0; repeat < 2; repeat++) {
        for (let i = 0; i < 2 * n; i++) {
            sequence.push(i);
        }
    }

    for (let i = n - 1; i >= 0; i--) {
        sequence.push(i);
    }

    for (let repeat = 0; repeat < 2; repeat++) {
        for (let i = 2 * n - 1; i >= 0; i--) {
            sequence.push(i);
        }
    }

    return sequence;
}

/* Random Access */
export function generateRandomAccesses(): number[] {
    const sequence: number[] = [];

    for (let i = 0; i < 64; i++) {
        const randomBlock = Math.floor(Math.random() * 1024);
        sequence.push(randomBlock);
    }

    return sequence;
}
