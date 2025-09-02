
import React from 'react';
import { CycleStats } from '../types';

interface SummaryStatisticsProps {
    stats: CycleStats;
}

const StatBox: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
    <div className="bg-zinc-800/50 border border-zinc-700/80 rounded-md p-3 text-center">
        <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{label}</div>
        <div className="text-2xl font-bold font-mono text-amber-400 mt-1">{value}</div>
    </div>
);

const SummaryStatistics: React.FC<SummaryStatisticsProps> = ({ stats }) => {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatBox label="Total Cycles" value={stats.totalCycles} />
            <StatBox label="Avg. Duration" value={stats.avgDuration} />
            <StatBox label="Avg. Start T°" value={stats.avgStartTemp} />
            <StatBox label="Avg. End T°" value={stats.avgEndTemp} />
        </div>
    );
};

export default SummaryStatistics;
