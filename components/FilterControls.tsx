
import React, { useState, useEffect, useCallback } from 'react';
import { ProcessedData } from '../types';

interface FilterControlsProps {
    dataM1: ProcessedData;
    dataM2: ProcessedData;
    onApply: (startTime: Date, endTime: Date, startHour: number, endHour: number) => void;
    onReset: () => void;
}

const toDateTimeLocalString = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
};

const FilterControls: React.FC<FilterControlsProps> = ({ dataM1, dataM2, onApply, onReset }) => {
    const [minDate, setMinDate] = useState('');
    const [maxDate, setMaxDate] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [startHour, setStartHour] = useState(0);
    const [endHour, setEndHour] = useState(24);
    
    useEffect(() => {
        const min1 = dataM1.timestamps[0];
        const max1 = dataM1.timestamps[dataM1.timestamps.length - 1];
        const min2 = dataM2.timestamps[0];
        const max2 = dataM2.timestamps[dataM2.timestamps.length - 1];

        const overallMin = min1 < min2 ? min1 : min2;
        const overallMax = max1 > max2 ? max1 : max2;

        const minDateStr = toDateTimeLocalString(overallMin);
        const maxDateStr = toDateTimeLocalString(overallMax);

        setMinDate(minDateStr);
        setMaxDate(maxDateStr);
        setStartTime(minDateStr);
        setEndTime(maxDateStr);
        setStartHour(0);
        setEndHour(24);
    }, [dataM1, dataM2]);

    const handleApply = () => {
        if (new Date(endTime) < new Date(startTime)) {
            alert('End date cannot be before start date.');
            return;
        }
        onApply(new Date(startTime), new Date(endTime), startHour, endHour);
    };

    const handleReset = useCallback(() => {
        setStartTime(minDate);
        setEndTime(maxDate);
        setStartHour(0);
        setEndHour(24);
        onReset();
    }, [minDate, maxDate, onReset]);

    const handleStartHourChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newStartHour = parseInt(e.target.value, 10);
        if (newStartHour >= endHour) {
            setEndHour(Math.min(24, newStartHour + 1));
        }
        setStartHour(newStartHour);
    };

    const handleEndHourChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newEndHour = parseInt(e.target.value, 10);
        if (newEndHour <= startHour) {
            setStartHour(Math.max(0, newEndHour - 1));
        }
        setEndHour(newEndHour);
    };

    return (
        <div className="bg-zinc-800 border border-zinc-700 rounded-md p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
                <h6 className="text-lg font-semibold text-white">Filter Controls</h6>
                <div className="flex gap-2">
                    <button onClick={handleReset} className="px-4 py-2 text-sm font-semibold text-white bg-zinc-700 rounded-md hover:bg-zinc-600 border border-zinc-600 transition">Reset</button>
                    <button onClick={handleApply} className="px-6 py-2 text-sm font-semibold text-white bg-amber-600 rounded-md hover:bg-amber-500 transition">Apply</button>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-1">From:</label>
                    <input type="datetime-local" value={startTime} min={minDate} max={maxDate} onChange={e => setStartTime(e.target.value)} className="w-full bg-zinc-900 border border-zinc-700 rounded-md p-2 text-white focus:ring-amber-500 focus:border-amber-500" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-1">To:</label>
                    <input type="datetime-local" value={endTime} min={minDate} max={maxDate} onChange={e => setEndTime(e.target.value)} className="w-full bg-zinc-900 border border-zinc-700 rounded-md p-2 text-white focus:ring-amber-500 focus:border-amber-500" />
                </div>
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Segment by Hour of Day (<span className="font-mono text-amber-400">{String(startHour).padStart(2, '0')}:00</span> - <span className="font-mono text-amber-400">{String(endHour).padStart(2, '0')}:00</span>)</label>
                    <div className="flex items-center gap-4">
                        <input type="range" min="0" max="24" value={startHour} onChange={handleStartHourChange} className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer" />
                        <input type="range" min="0" max="24" value={endHour} onChange={handleEndHourChange} className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FilterControls;