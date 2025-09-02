
import React from 'react';
import { AdvancedCycleAnalysis, StatisticalMeasures } from '../types';

interface AdvancedStatisticsProps {
    analysis: AdvancedCycleAnalysis;
}

const formatValue = (value: number | null, unit: string = '', decimals: number = 1): string => {
    if (value === null || !isFinite(value)) return 'N/A';
    return `${value.toFixed(decimals)}${unit}`;
};

const formatDistribution = (dist: StatisticalMeasures['distribution'] | null, unit: string = ''): string => {
    if (!dist) return 'N/A';
    return `
        ${dist.min.toFixed(1)}${unit} | 
        ${dist.q1.toFixed(1)}${unit} | 
        ${dist.median.toFixed(1)}${unit} | 
        ${dist.q3.toFixed(1)}${unit} | 
        ${dist.max.toFixed(1)}${unit}
    `.replace(/\s/g, '');
};

const StatRow: React.FC<{ label: string; stats: StatisticalMeasures; unit: string }> = ({ label, stats, unit }) => (
    <tr className="border-b border-zinc-700/50 hover:bg-zinc-700/30">
        <td className="px-4 py-3 font-semibold text-zinc-300">{label}</td>
        <td className="px-4 py-3 font-mono">{formatValue(stats.mode, unit)}</td>
        <td className="px-4 py-3 font-mono">{formatValue(stats.median, unit)}</td>
        <td className="px-4 py-3 font-mono">{formatValue(stats.stdDev, unit, 2)}</td>
        <td className="px-4 py-3 font-mono">{formatValue(stats.range, unit)}</td>
        <td className="px-4 py-3 font-mono text-xs">{formatDistribution(stats.distribution, unit)}</td>
    </tr>
);

const StatisticsTable: React.FC<{ title: string; stats: AdvancedCycleAnalysis['heating' | 'cooling'] }> = ({ title, stats }) => (
     <div className="bg-zinc-800 border border-zinc-700 rounded-md overflow-hidden">
        <h3 className="text-lg font-semibold text-white p-4 bg-zinc-700/30">{title}</h3>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="bg-zinc-700/50 text-xs text-zinc-400 uppercase">
                    <tr>
                        <th className="px-4 py-2">Métrica</th>
                        <th className="px-4 py-2">Moda</th>
                        <th className="px-4 py-2">Mediana</th>
                        <th className="px-4 py-2">Desv. Estándar</th>
                        <th className="px-4 py-2">Rango</th>
                        <th className="px-4 py-2 whitespace-nowrap">Distribución (Mín|Q1|Med|Q3|Máx)</th>
                    </tr>
                </thead>
                <tbody>
                    <StatRow label="Duración" stats={stats.duration} unit="s" />
                    <StatRow label="Temp. Inicio" stats={stats.startTemp} unit="°C" />
                    <StatRow label="Temp. Fin" stats={stats.endTemp} unit="°C" />
                    <StatRow label="Cambio de Temp." stats={stats.tempChange} unit="°C" />
                </tbody>
            </table>
        </div>
    </div>
);


const AdvancedStatistics: React.FC<AdvancedStatisticsProps> = ({ analysis }) => {
    return (
        <div className="flex flex-col gap-6 mt-2">
            <h2 className="text-2xl font-bold text-center text-white">Análisis Estadístico Avanzado</h2>
            <StatisticsTable title="Análisis Estadístico de Calentamiento" stats={analysis.heating} />
            <StatisticsTable title="Análisis Estadístico de Enfriamiento" stats={analysis.cooling} />
        </div>
    );
};

export default AdvancedStatistics;
