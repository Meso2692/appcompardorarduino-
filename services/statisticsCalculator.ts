
import { Cycle, CycleStats } from '../types';

const formatDuration = (ms: number | null): string => {
    if (ms === null || ms <= 0) return '00:00';
    const totalSeconds = Math.round(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

export const calculateCycleStats = (cycles: Cycle[]): CycleStats => {
    const totalCycles = cycles.length;

    if (totalCycles === 0) {
        return {
            totalCycles: 0,
            avgDuration: 'N/A',
            avgStartTemp: 'N/A',
            avgEndTemp: 'N/A',
        };
    }

    const validDurations = cycles.map(c => c.duracion).filter(d => d !== null) as number[];
    const validStartTemps = cycles.map(c => c.t_inicio).filter(t => t !== null) as number[];
    const validEndTemps = cycles.map(c => c.t_fin).filter(t => t !== null) as number[];

    const sumDurations = validDurations.reduce((acc, curr) => acc + curr, 0);
    const sumStartTemps = validStartTemps.reduce((acc, curr) => acc + curr, 0);
    const sumEndTemps = validEndTemps.reduce((acc, curr) => acc + curr, 0);

    const avgDurationMs = validDurations.length > 0 ? sumDurations / validDurations.length : 0;
    const avgStartTempVal = validStartTemps.length > 0 ? sumStartTemps / validStartTemps.length : null;
    const avgEndTempVal = validEndTemps.length > 0 ? sumEndTemps / validEndTemps.length : null;
    
    return {
        totalCycles,
        avgDuration: formatDuration(avgDurationMs),
        avgStartTemp: avgStartTempVal !== null ? `${avgStartTempVal.toFixed(1)}°C` : 'N/A',
        avgEndTemp: avgEndTempVal !== null ? `${avgEndTempVal.toFixed(1)}°C` : 'N/A',
    };
};
