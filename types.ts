

export interface RawDataRow {
    Fecha: Date;
    Hora: Date;
    Temp_Calor_C: number;
    Temp_Frio_C: number;
    Corriente_A: number;
}

export interface ProcessedData {
    timestamps: Date[];
    tempCalor: number[];
    tempFrio: number[];
    corriente: number[];
    filename: string;
}

export interface Cycle {
    inicio: Date | null;
    fin: Date | null;
    t_inicio: number | null;
    t_fin: number | null;
    duracion: number | null;
}

export interface AnalyzedCycles {
    calor: Cycle[];
    frio: Cycle[];
}

export interface Status {
    type: 'info' | 'success' | 'danger';
    message: string;
}

export interface CycleStats {
    totalCycles: number;
    avgDuration: string;
    avgStartTemp: string;
    avgEndTemp: string;
}

// Types for Comparative Analysis
export type MetricPreference = 'lower' | 'higher';

export interface ComparativeMetric {
    m1: number;
    m2: number;
    deltaPercentage: number | null;
    preference: MetricPreference;
}

export interface ComparativeStats {
    heating: {
        totalCycles: ComparativeMetric;
        avgDuration: ComparativeMetric;
        avgTempChange: ComparativeMetric;
    };
    cooling: {
        totalCycles: ComparativeMetric;
        avgDuration: ComparativeMetric;
        avgTempChange: ComparativeMetric;
    };
}

// Types for Advanced Statistics
export interface StatisticalMeasures {
    mode: number | null;
    median: number | null;
    stdDev: number | null;
    range: number | null;
    distribution: {
        min: number;
        q1: number;
        median: number;
        q3: number;
        max: number;
    } | null;
}

export interface AdvancedCycleStats {
    duration: StatisticalMeasures;
    startTemp: StatisticalMeasures;
    endTemp: StatisticalMeasures;
    tempChange: StatisticalMeasures;
}

export interface AdvancedCycleAnalysis {
    heating: AdvancedCycleStats;
    cooling: AdvancedCycleStats;
}
