
import { Cycle, AnalyzedCycles, AdvancedCycleStats, StatisticalMeasures, AdvancedCycleAnalysis } from '../types';

const getValidNumbers = (arr: (number | null)[]): number[] => {
    return arr.filter(n => n !== null && isFinite(n)) as number[];
};

const calculateMedian = (numbers: number[]): number | null => {
    if (numbers.length === 0) return null;
    const sorted = [...numbers].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
};

const calculateMode = (numbers: number[]): number | null => {
    if (numbers.length === 0) return null;
    const frequency: { [key: number]: number } = {};
    let maxFreq = 0;
    let mode: number | null = null;
    
    numbers.forEach(num => {
        frequency[num] = (frequency[num] || 0) + 1;
        if (frequency[num] > maxFreq) {
            maxFreq = frequency[num];
            mode = num;
        }
    });
    return mode;
};

const calculateStdDev = (numbers: number[]): number | null => {
    if (numbers.length < 2) return null;
    const mean = numbers.reduce((acc, val) => acc + val, 0) / numbers.length;
    const variance = numbers.reduce((acc, val) => acc + (val - mean) ** 2, 0) / (numbers.length - 1);
    return Math.sqrt(variance);
};

const calculateDistribution = (numbers: number[]): StatisticalMeasures['distribution'] => {
    if (numbers.length === 0) return null;
    const sorted = [...numbers].sort((a, b) => a - b);
    const min = sorted[0];
    const max = sorted[sorted.length - 1];
    const median = calculateMedian(sorted)!;
    
    const midIndex = Math.floor(sorted.length / 2);
    const lowerHalf = sorted.length % 2 === 0 ? sorted.slice(0, midIndex) : sorted.slice(0, midIndex);
    const upperHalf = sorted.slice(midIndex + (sorted.length % 2 === 0 ? 0 : 1));

    const q1 = calculateMedian(lowerHalf) ?? 0;
    const q3 = calculateMedian(upperHalf) ?? 0;

    return { min, q1, median, q3, max };
}

const analyzeNumberSet = (numbers: number[]): StatisticalMeasures => {
    if (numbers.length === 0) {
        return { mode: null, median: null, stdDev: null, range: null, distribution: null };
    }

    const min = Math.min(...numbers);
    const max = Math.max(...numbers);
    
    // For mode calculation on continuous data, round to a reasonable precision
    const roundedForMode = numbers.map(n => Math.round(n * 10) / 10);

    return {
        mode: calculateMode(roundedForMode),
        median: calculateMedian(numbers),
        stdDev: calculateStdDev(numbers),
        range: max - min,
        distribution: calculateDistribution(numbers),
    };
};

const getStatsForCycles = (cycles: Cycle[], isCooling: boolean): AdvancedCycleStats => {
    const durations = getValidNumbers(cycles.map(c => c.duracion));
    const startTemps = getValidNumbers(cycles.map(c => c.t_inicio));
    const endTemps = getValidNumbers(cycles.map(c => c.t_fin));
    const tempChanges = getValidNumbers(cycles.map(c => {
        if (c.t_inicio === null || c.t_fin === null) return null;
        return isCooling ? c.t_inicio - c.t_fin : c.t_fin - c.t_inicio;
    }));

    return {
        duration: analyzeNumberSet(durations.map(d => d / 1000)), // Convert ms to seconds
        startTemp: analyzeNumberSet(startTemps),
        endTemp: analyzeNumberSet(endTemps),
        tempChange: analyzeNumberSet(tempChanges),
    };
};

export const calculateAdvancedCycleAnalysis = (analyzedCycles: AnalyzedCycles): AdvancedCycleAnalysis => {
    return {
        heating: getStatsForCycles(analyzedCycles.calor, false),
        cooling: getStatsForCycles(analyzedCycles.frio, true),
    };
};
