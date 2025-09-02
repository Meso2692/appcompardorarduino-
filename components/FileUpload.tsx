
import React, { useCallback, useRef } from 'react';
import { ProcessedData } from '../types';
import { UploadIcon } from './icons';

interface FileUploadProps {
    machineId: 'm1' | 'm2';
    onFileProcess: (machineId: 'm1' | 'm2', file: File) => void;
    fileData: ProcessedData | null;
}

const FileUpload: React.FC<FileUploadProps> = ({ machineId, onFileProcess, fileData }) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            onFileProcess(machineId, event.target.files[0]);
        }
    };

    const handleClick = () => {
        inputRef.current?.click();
    };

    const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
    };

    const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        if (event.dataTransfer.files && event.dataTransfer.files[0]) {
            onFileProcess(machineId, event.dataTransfer.files[0]);
        }
    };

    const isLoaded = fileData !== null;
    const boxClasses = `
        border-2 border-dashed rounded-md p-6 text-center cursor-pointer transition-all duration-300 flex flex-col justify-center items-center h-full
        ${isLoaded 
            ? 'border-amber-500 bg-amber-500/10' 
            : 'border-zinc-600 hover:bg-zinc-700/50 hover:border-amber-500'}
    `;

    return (
        <div className="bg-zinc-800 border border-zinc-700 rounded-md p-6 h-full">
            <h5 className="text-xl font-semibold text-white mb-4">Equipment {machineId === 'm1' ? '1' : '2'}</h5>
            <input
                type="file"
                ref={inputRef}
                onChange={handleFileChange}
                className="hidden"
                accept=".xlsx, .xls"
            />
            <div
                className={boxClasses}
                onClick={handleClick}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
            >
                <UploadIcon className={`w-10 h-10 mb-3 ${isLoaded ? 'text-amber-400' : 'text-zinc-500'}`} />
                <p className={`font-semibold ${isLoaded ? 'text-amber-300' : 'text-zinc-300'}`}>
                    {fileData?.filename || 'Drag & drop or click to upload'}
                </p>
                <p className="text-xs text-zinc-400 mt-1">
                    (XLSX or XLS file)
                </p>
            </div>
        </div>
    );
};

export default FileUpload;