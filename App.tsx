
import React, { useState, useCallback } from 'react';
import { processXlsxFile } from './services/dataProcessor';
import { ProcessedData, Status } from './types';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import FilterControls from './components/FilterControls';
import Dashboard from './components/Dashboard';
import StatusMessage from './components/StatusMessage';
import ComparativeAnalysis from './components/ComparativeAnalysis';

const App: React.FC = () => {
    const [machineData, setMachineData] = useState<{ m1: ProcessedData | null; m2: ProcessedData | null }>({ m1: null, m2: null });
    const [filteredData, setFilteredData] = useState<{ m1: ProcessedData | null; m2: ProcessedData | null }>({ m1: null, m2: null });
    const [status, setStatus] = useState<Status | null>(null);

    const handleFileProcess = useCallback(async (machineId: 'm1' | 'm2', file: File) => {
        setStatus({ type: 'info', message: `Processing file for Equipment ${machineId === 'm1' ? 1 : 2}...` });
        try {
            const data = await processXlsxFile(file);
            setMachineData(prev => ({ ...prev, [machineId]: { ...data, filename: file.name } }));
            
            // Check if the other machine data exists to apply initial filter
            setMachineData(currentMachineData => {
                if (currentMachineData.m1 && currentMachineData.m2) {
                    setFilteredData({ m1: currentMachineData.m1, m2: currentMachineData.m2 });
                    setStatus({ type: 'success', message: 'Both files loaded. Displaying initial data.' });
                } else {
                    setStatus({ type: 'success', message: `File for Equipment ${machineId === 'm1' ? 1 : 2} loaded.` });
                }
                return currentMachineData;
            });

        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
            setStatus({ type: 'danger', message: `Error in file for Equipment ${machineId === 'm1' ? 1 : 2}: ${errorMessage}` });
            setMachineData(prev => ({ ...prev, [machineId]: null }));
        }
    }, []);

    const handleFilterApply = useCallback((startTime: Date, endTime: Date, startHour: number, endHour: number) => {
        if (!machineData.m1 || !machineData.m2) {
            setStatus({ type: 'danger', message: 'Both files must be loaded to apply filters.' });
            return;
        }

        const filterData = (data: ProcessedData) => {
            const filtered: ProcessedData = { timestamps: [], tempCalor: [], tempFrio: [], corriente: [], filename: data.filename };
            for (let i = 0; i < data.timestamps.length; i++) {
                const ts = data.timestamps[i];
                const hour = ts.getHours();
                const isInDateRange = ts >= startTime && ts <= endTime;
                const isInHourRange = hour >= startHour && (endHour === 24 ? hour <= 23 : hour < endHour);
                
                if (isInDateRange && isInHourRange) {
                    filtered.timestamps.push(ts);
                    filtered.tempCalor.push(data.tempCalor[i]);
                    filtered.tempFrio.push(data.tempFrio[i]);
                    filtered.corriente.push(data.corriente[i]);
                }
            }
            return filtered;
        };

        setFilteredData({
            m1: filterData(machineData.m1),
            m2: filterData(machineData.m2)
        });
        setStatus({ type: 'success', message: 'Filters applied successfully.' });
    }, [machineData]);

    const handleReset = useCallback(() => {
        if (machineData.m1 && machineData.m2) {
            setFilteredData({ m1: machineData.m1, m2: machineData.m2 });
            setStatus({ type: 'info', message: 'Filters have been reset.' });
        }
    }, [machineData]);
    
    const showDashboard = !!(filteredData.m1 && filteredData.m2);

    return (
        <div className="bg-zinc-900 min-h-screen text-gray-300 font-sans p-4 sm:p-8">
            <div className="container mx-auto max-w-7xl">
                <Header />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <FileUpload machineId="m1" onFileProcess={handleFileProcess} fileData={machineData.m1} />
                    <FileUpload machineId="m2" onFileProcess={handleFileProcess} fileData={machineData.m2} />
                </div>
                
                <div className="mb-6">
                    <StatusMessage status={status} />
                </div>

                {machineData.m1 && machineData.m2 && (
                    <FilterControls 
                        dataM1={machineData.m1} 
                        dataM2={machineData.m2} 
                        onApply={handleFilterApply}
                        onReset={handleReset}
                    />
                )}

                {showDashboard && <ComparativeAnalysis dataM1={filteredData.m1!} dataM2={filteredData.m2!} />}
                {showDashboard && <Dashboard dataM1={filteredData.m1!} dataM2={filteredData.m2!} />}
            </div>
        </div>
    );
};

export default App;
