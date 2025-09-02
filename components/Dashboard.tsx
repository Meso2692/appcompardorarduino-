
import React from 'react';
import { ProcessedData } from '../types';
import MachineColumn from './MachineColumn';

interface DashboardProps {
    dataM1: ProcessedData;
    dataM2: ProcessedData;
}

const Dashboard: React.FC<DashboardProps> = ({ dataM1, dataM2 }) => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
            <MachineColumn machineId="m1" data={dataM1} />
            <MachineColumn machineId="m2" data={dataM2} />
        </div>
    );
};

export default Dashboard;
