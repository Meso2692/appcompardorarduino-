
import * as XLSX from 'xlsx';
import { Cycle } from '../types';

const formatTime = (d: Date | null) => d ? d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : 'N/A';
const formatDate = (d: Date | null) => d ? d.toLocaleDateString('es-ES') : 'N/A';
const formatDuration = (ms: number | null) => {
    if (ms === null || ms <= 0) return '00:00';
    const totalSeconds = Math.round(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

export const exportCyclesToXLSX = (cycles: Cycle[], originalFilename: string, cycleType: 'calor' | 'frio') => {
    if (cycles.length === 0) {
        alert('No data available to export with the current filters.');
        return;
    }

    const filenameBase = originalFilename.split('.')[0];
    const exportFilename = `${filenameBase}_Cycles_${cycleType}.xlsx`;

    const dataToExport = cycles.map((cycle, index) => ({
        '#': index + 1,
        'Start Date': formatDate(cycle.inicio),
        'Start Time': formatTime(cycle.inicio),
        'End Date': formatDate(cycle.fin),
        'End Time': formatTime(cycle.fin),
        'Start Temp (°C)': cycle.t_inicio?.toFixed(1) ?? 'N/A',
        'End Temp (°C)': cycle.t_fin?.toFixed(1) ?? 'N/A',
        'Duration (mm:ss)': formatDuration(cycle.duracion),
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Cycle Details');
    
    worksheet['!cols'] = [
        { wch: 5 },  // #
        { wch: 15 }, // Start Date
        { wch: 15 }, // Start Time
        { wch: 15 }, // End Date
        { wch: 15 }, // End Time
        { wch: 20 }, // Start Temp
        { wch: 20 }, // End Temp
        { wch: 20 }, // Duration
    ];

    XLSX.writeFile(workbook, exportFilename);
};
