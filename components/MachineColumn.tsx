

import React, { useMemo } from 'react';
import { ProcessedData } from '../types';
import { analyzeCycles } from '../services/cycleAnalyzer';
import { calculateCycleStats } from '../services/statisticsCalculator';
import { calculateAdvancedCycleAnalysis } from '../services/advancedStatisticsCalculator';
import CycleChart from './CycleChart';
import CycleTable from './CycleTable';
import SummaryStatistics from './SummaryStatistics';
import AdvancedStatistics from './AdvancedStatistics';

interface MachineColumnProps {
    machineId: 'm1' | 'm2';
    data: ProcessedData;
}

const MachineColumn: React.FC<MachineColumnProps> = ({ machineId, data }) => {
    const cycles = useMemo(() => analyzeCycles(data), [data]);
    const machineName = data.filename.split('.')[0] || `Equipment ${machineId === 'm1' ? 1 : 2}`;

    const heatingStats = useMemo(() => calculateCycleStats(cycles.calor), [cycles.calor]);
    const coolingStats = useMemo(() => calculateCycleStats(cycles.frio), [cycles.frio]);

    const advancedStats = useMemo(() => calculateAdvancedCycleAnalysis(cycles), [cycles]);

    return (
        <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-center text-white break-all">{machineName}</h2>
            
            <div className="bg-zinc-800 border border-zinc-700 rounded-md p-4">
                <CycleChart
                    title="Heating Analysis"
                    data={data}
                    tempDataKey="tempCalor"
                    tempColor="#ef4444"
                    tempName="Hot Temp."
                />
            </div>

            <SummaryStatistics stats={heatingStats} />

            <CycleTable 
                title="Heating Cycle Details" 
                cycles={cycles.calor}
                machineId={machineId}
                cycleType="calor"
                filename={data.filename}
            />

            <div className="bg-zinc-800 border border-zinc-700 rounded-md p-4">
                <CycleChart
                    title="Cooling Analysis"
                    data={data}
                    tempDataKey="tempFrio"
                    tempColor="#3b82f6"
                    tempName="Cold Temp."
                />
            </div>
            
            <SummaryStatistics stats={coolingStats} />

            <CycleTable 
                title="Cooling Cycle Details" 
                cycles={cycles.frio}
                machineId={machineId}
                cycleType="frio"
                filename={data.filename}
            />

            <AdvancedStatistics analysis={advancedStats} />
        </div>
    );
};

export default MachineColumn;
