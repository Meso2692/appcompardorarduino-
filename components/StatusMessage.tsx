
import React from 'react';
import { Status } from '../types';
import { InfoIcon, SuccessIcon, DangerIcon, LoadingIcon } from './icons';

interface StatusMessageProps {
    status: Status | null;
}

const StatusMessage: React.FC<StatusMessageProps> = ({ status }) => {
    if (!status) return null;

    const baseClasses = "flex items-center p-4 mb-4 text-sm rounded-md border";
    let specificClasses = '';
    let IconComponent: React.FC<{className?:string}> = () => null;

    switch (status.type) {
        case 'info':
            specificClasses = "text-sky-300 bg-sky-500/10 border-sky-500/30";
            IconComponent = status.message.toLowerCase().includes('processing') ? LoadingIcon : InfoIcon;
            break;
        case 'success':
            specificClasses = "text-emerald-300 bg-emerald-500/10 border-emerald-500/30";
            IconComponent = SuccessIcon;
            break;
        case 'danger':
            specificClasses = "text-red-300 bg-red-500/10 border-red-500/30";
            IconComponent = DangerIcon;
            break;
    }

    return (
        <div className={`${baseClasses} ${specificClasses}`} role="alert">
            <IconComponent className="w-5 h-5 mr-3" />
            <span className="font-medium">{status.message}</span>
        </div>
    );
};

export default StatusMessage;