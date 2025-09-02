
import { ProcessedData, Cycle, AnalyzedCycles } from '../types';
import { UMBRAL_CORRIENTE_CALOR, UMBRAL_CORRIENTE_FRIO } from '../constants';

export const analyzeCycles = (data: ProcessedData): AnalyzedCycles => {
    const cycles: AnalyzedCycles = { calor: [], frio: [] };
    let currentHeatCycle: Cycle | null = null;
    let currentCoolCycle: Cycle | null = null;

    for (let i = 0; i < data.timestamps.length; i++) {
        const ts = data.timestamps[i];
        const current = data.corriente[i];
        const tempCalor = data.tempCalor[i];
        const tempFrio = data.tempFrio[i];

        // Heating cycle logic
        if (current > UMBRAL_CORRIENTE_CALOR && !currentHeatCycle) {
            currentHeatCycle = { inicio: ts, t_inicio: tempCalor, fin: null, t_fin: null, duracion: null };
        } else if (current < UMBRAL_CORRIENTE_CALOR && currentHeatCycle) {
            currentHeatCycle.fin = ts;
            currentHeatCycle.t_fin = tempCalor;
            if (currentHeatCycle.inicio) {
                currentHeatCycle.duracion = currentHeatCycle.fin.getTime() - currentHeatCycle.inicio.getTime();
                if (currentHeatCycle.duracion > 0) {
                    cycles.calor.push({ ...currentHeatCycle });
                }
            }
            currentHeatCycle = null;
        }

        // Cooling cycle logic
        if (current > UMBRAL_CORRIENTE_FRIO && !currentCoolCycle) {
            currentCoolCycle = { inicio: ts, t_inicio: tempFrio, fin: null, t_fin: null, duracion: null };
        } else if (current < UMBRAL_CORRIENTE_FRIO && currentCoolCycle) {
            currentCoolCycle.fin = ts;
            currentCoolCycle.t_fin = tempFrio;
            if (currentCoolCycle.inicio) {
                currentCoolCycle.duracion = currentCoolCycle.fin.getTime() - currentCoolCycle.inicio.getTime();
                if (currentCoolCycle.duracion > 0) {
                    cycles.frio.push({ ...currentCoolCycle });
                }
            }
            currentCoolCycle = null;
        }
    }
    
    return cycles;
};
