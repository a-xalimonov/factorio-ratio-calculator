export function euclideanAlgorithm(a: number, b: number): number {
    for (let i = 0; i < 1000; i++) {
        if (a * b === 0) return a + b;
        if (a > b) a %= b;
        else b %= a;
    }
    return -1;
}
