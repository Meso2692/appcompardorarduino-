import React, { useState, useMemo } from 'react';
import { Cycle } from '../types';
import { exportCyclesToXLSX } from '../services/exporter';
import { ExportIcon, ClearIcon } from './icons';

interface CycleTableProps {
    title: string;
    cycles: Cycle[];
    machineId: 'm1' | 'm2';
    cycleType: 'calor' | 'frio';
    filename: string;
}

const formatTime = (d: Date | null) => d ? d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : 'N/A';
const formatDuration = (ms: number | null) => {
    if (ms === null || ms <= 0) return '00:00';
    const totalSeconds = Math.round(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

const CycleTable: React.FC<CycleTableProps> = ({ title, cycles, machineId, cycleType, filename }) => {
    const [minTemp, setMinTemp] = useState('');
    const [maxTemp, setMaxTemp] = useState('');

    const filteredCycles = useMemo(() => {
        const min = parseFloat(minTemp);
        const max = parseFloat(maxTemp);
        return cycles.filter(c => 
            (isNaN(min) || (c.t_inicio !== null && c.t_inicio >= min)) &&
            (isNaN(max) || (c.t_inicio !== null && c.t_inicio <= max))
        );
    }, [cycles, minTemp, maxTemp]);
    
    const handleExport = () => {
        exportCyclesToXLSX(filteredCycles, filename, cycleType);
    };

    const handleClearFilters = () => {
        setMinTemp('');
        setMaxTemp('');
    };

    return (
        <div className="bg-zinc-800 border border-zinc-700 rounded-md overflow-hidden">
            <div className="p-4 border-b border-zinc-700 flex flex-wrap justify-between items-center gap-4">
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <div className="flex items-center gap-2">
                    <input type="number" placeholder="Min T°" value={minTemp} onChange={(e) => setMinTemp(e.target.value)} className="w-20 bg-zinc-900 border border-zinc-700 rounded-md p-1.5 text-sm text-white focus:ring-amber-500 focus:border-amber-500" />
                    <input type="number" placeholder="Max T°" value={maxTemp} onChange={(e) => setMaxTemp(e.target.value)} className="w-20 bg-zinc-900 border border-zinc-700 rounded-md p-1.5 text-sm text-white focus:ring-amber-500 focus:border-amber-500" />
                    <button onClick={handleClearFilters} className="p-2 text-sm font-semibold text-white bg-zinc-700 rounded-md hover:bg-zinc-600 border border-zinc-600 transition" title="Clear temperature filters">
                       <ClearIcon className="w-4 h-4" />
                    </button>
                    <button onClick={handleExport} className="p-2 text-sm font-semibold text-white bg-zinc-700 rounded-md hover:bg-zinc-600 border border-zinc-600 transition" title="Export to XLSX">
                       <ExportIcon className="w-4 h-4" />
                    </button>
                </div>
            </div>
            <div className="overflow-x-auto max-h-96">
                <table className="w-full text-sm text-left text-zinc-300">
                    <thead className="bg-zinc-700/50 text-xs text-zinc-400 uppercase sticky top-0">
                        <tr>
                            <th scope="col" className="px-4 py-3">#</th>
                            <th scope="col" className="px-4 py-3">Start</th>
                            <th scope="col" className="px-4 py-3">End</th>
                            <th scope="col" className="px-4 py-3">Start T°</th>
                            <th scope="col" className="px-4 py-3">End T°</th>
                            <th scope="col" className="px-4 py-3">Duration</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredCycles.length > 0 ? filteredCycles.map((cycle, index) => (
                            <tr key={index} className="border-b border-zinc-700 hover:bg-zinc-700/50">
                                <td className="px-4 py-2 font-mono">{index + 1}</td>
                                <td className="px-4 py-2 font-mono">{formatTime(cycle.inicio)}</td>
                                <td className="px-4 py-2 font-mono">{formatTime(cycle.fin)}</td>
                                <td className="px-4 py-2 font-mono">{cycle.t_inicio?.toFixed(1) ?? 'N/A'}°C</td>
                                <td className="px-4 py-2 font-mono">{cycle.t_fin?.toFixed(1) ?? 'N/A'}°C</td>
                                <td className="px-4 py-2 font-mono">{formatDuration(cycle.duracion)}</td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={6} className="text-center py-4 text-zinc-500">No cycles match the current filters.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CycleTable;