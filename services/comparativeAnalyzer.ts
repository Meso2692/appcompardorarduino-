
import { AnalyzedCycles, Cycle, ComparativeStats, ComparativeMetric, MetricPreference } from '../types';

const calculateAverage = (arr: (number | null)[]): number => {
    const validItems = arr.filter(item => item !== null && typeof item === 'number' && isFinite(item)) as number[];
    if (validItems.length === 0) return 0;
    return validItems.reduce((acc, curr) => acc + curr, 0) / validItems.length;
};

const createComparativeMetric = (m1_val: number, m2_val: number, preference: MetricPreference): ComparativeMetric => {
    let deltaPercentage: number | null = null;
    if (m2_val !== 0) {
        deltaPercentage = ((m1_val - m2_val) / m2_val) * 100;
    } else if (m1_val !== 0) {
        deltaPercentage = Infinity; // M1 has a value, M2 is zero
    }

    return {
        m1: m1_val,
        m2: m2_val,
        deltaPercentage,
        preference
    };
};


const analyzeCycleSet = (cycles: Cycle[], isCooling: boolean) => {
    const totalCycles = cycles.length;
    const avgDuration = calculateAverage(cycles.map(c => c.duracion));
    
    let avgTempChange: number;
    if(isCooling){
        // For cooling, we want t_inicio - t_fin (a positive drop)
        avgTempChange = calculateAverage(cycles.map(c => c.t_inicio !== null && c.t_fin !== null ? c.t_inicio - c.t_fin : null));
    } else {
        // For heating, we want t_fin - t_inicio (a positive rise)
        avgTempChange = calculateAverage(cycles.map(c => c.t_inicio !== null && c.t_fin !== null ? c.t_fin - c.t_inicio : null));
    }

    return { totalCycles, avgDuration, avgTempChange };
};

export const performComparativeAnalysis = (cyclesM1: AnalyzedCycles, cyclesM2: AnalyzedCycles): ComparativeStats => {
    const heatingM1 = analyzeCycleSet(cyclesM1.calor, false);
    const heatingM2 = analyzeCycleSet(cyclesM2.calor, false);
    const coolingM1 = analyzeCycleSet(cyclesM1.frio, true);
    const coolingM2 = analyzeCycleSet(cyclesM2.frio, true);

    return {
        heating: {
            totalCycles: createComparativeMetric(heatingM1.totalCycles, heatingM2.totalCycles, 'higher'),
            avgDuration: createComparativeMetric(heatingM1.avgDuration, heatingM2.avgDuration, 'lower'),
            avgTempChange: createComparativeMetric(heatingM1.avgTempChange, heatingM2.avgTempChange, 'higher'),
        },
        cooling: {
            totalCycles: createComparativeMetric(coolingM1.totalCycles, coolingM2.totalCycles, 'higher'),
            avgDuration: createComparativeMetric(coolingM1.avgDuration, coolingM2.avgDuration, 'lower'),
            avgTempChange: createComparativeMetric(coolingM1.avgTempChange, coolingM2.avgTempChange, 'higher'),
        }
    };
};
