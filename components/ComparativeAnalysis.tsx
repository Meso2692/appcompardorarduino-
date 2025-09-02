
import React, { useMemo } from 'react';
import { ProcessedData, ComparativeStats, ComparativeMetric } from '../types';
import { analyzeCycles } from '../services/cycleAnalyzer';
import { performComparativeAnalysis } from '../services/comparativeAnalyzer';
import { TrendingUpIcon, TrendingDownIcon } from './icons';

interface ComparativeAnalysisProps {
    dataM1: ProcessedData;
    dataM2: ProcessedData;
}

const formatValue = (value: number, unit: string, decimals = 1): string => {
    if (unit === 's') {
        const totalSeconds = Math.round(value / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }
    if (unit === 'count') {
        return value.toString();
    }
    return `${value.toFixed(decimals)}${unit}`;
};

const DeltaBadge: React.FC<{ metric: ComparativeMetric }> = ({ metric }) => {
    if (metric.deltaPercentage === null || !isFinite(metric.deltaPercentage)) {
        return <span className="text-zinc-500">—</span>;
    }

    const isM1Better = metric.preference === 'lower' ? metric.m1 < metric.m2 : metric.m1 > metric.m2;
    const isM2Better = metric.preference === 'lower' ? metric.m2 < metric.m1 : metric.m2 > metric.m1;
    
    let colorClass = 'bg-zinc-700 text-zinc-300';
    if (isM1Better) colorClass = 'bg-emerald-500/20 text-emerald-300';
    if (isM2Better) colorClass = 'bg-red-500/20 text-red-300';
    
    const Icon = metric.deltaPercentage > 0 ? TrendingUpIcon : TrendingDownIcon;

    return (
        <span className={`inline-flex items-center gap-1.5 font-mono text-sm px-2 py-1 rounded-full ${colorClass}`}>
            <Icon className="w-4 h-4" />
            {metric.deltaPercentage.toFixed(1)}%
        </span>
    );
};


const MetricRow: React.FC<{ label: string, metric: ComparativeMetric, unit: string, decimals?: number }> = ({ label, metric, unit, decimals }) => (
    <tr className="border-b border-zinc-700/50">
        <td className="px-4 py-3 font-semibold text-zinc-300">{label}</td>
        <td className="px-4 py-3 font-mono text-white">{formatValue(metric.m1, unit, decimals)}</td>
        <td className="px-4 py-3 font-mono text-white">{formatValue(metric.m2, unit, decimals)}</td>
        <td className="px-4 py-3 text-right"><DeltaBadge metric={metric} /></td>
    </tr>
);

const ComparisonTable: React.FC<{ title: string; stats: ComparativeStats['heating'] | ComparativeStats['cooling']; machineNames: {m1: string, m2: string} }> = ({ title, stats, machineNames }) => (
    <div className="bg-zinc-800 border border-zinc-700 rounded-md overflow-hidden">
        <h3 className="text-lg font-semibold text-white p-4 bg-zinc-700/30">{title}</h3>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="bg-zinc-700/50 text-xs text-zinc-400 uppercase">
                    <tr>
                        <th className="px-4 py-2">Metric</th>
                        <th className="px-4 py-2 truncate">{machineNames.m1}</th>
                        <th className="px-4 py-2 truncate">{machineNames.m2}</th>
                        <th className="px-4 py-2 text-right">Difference (M1 vs M2)</th>
                    </tr>
                </thead>
                <tbody>
                    <MetricRow label="Total Cycles" metric={stats.totalCycles} unit="count" decimals={0} />
                    <MetricRow label="Avg. Duration" metric={stats.avgDuration} unit="s" />
                    <MetricRow label="Avg. Temp. Change" metric={stats.avgTempChange} unit="°C" />
                </tbody>
            </table>
        </div>
    </div>
);


const ComparativeAnalysis: React.FC<ComparativeAnalysisProps> = ({ dataM1, dataM2 }) => {
    const comparativeStats = useMemo(() => {
        if (!dataM1 || !dataM2) return null;
        const cyclesM1 = analyzeCycles(dataM1);
        const cyclesM2 = analyzeCycles(dataM2);
        return performComparativeAnalysis(cyclesM1, cyclesM2);
    }, [dataM1, dataM2]);

    if (!comparativeStats) return null;

    const machineNames = {
        m1: dataM1.filename.split('.')[0] || 'Equipment 1',
        m2: dataM2.filename.split('.')[0] || 'Equipment 2',
    }

    return (
        <div className="mb-8">
            <h2 className="text-2xl font-bold text-center text-white mb-4">Head-to-Head Comparison</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ComparisonTable title="Heating Comparison" stats={comparativeStats.heating} machineNames={machineNames} />
                <ComparisonTable title="Cooling Comparison" stats={comparativeStats.cooling} machineNames={machineNames} />
            </div>
        </div>
    );
};

export default ComparativeAnalysis;