
import React, { useRef, useCallback } from 'react';
import { toJpeg } from 'html-to-image';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ProcessedData } from '../types';
import { DownloadIcon } from './icons';

interface CycleChartProps {
    title: string;
    data: ProcessedData;
    tempDataKey: 'tempCalor' | 'tempFrio';
    tempColor: string;
    tempName: string;
}

const CycleChart: React.FC<CycleChartProps> = ({ title, data, tempDataKey, tempColor, tempName }) => {
    const chartRef = useRef<HTMLDivElement>(null);

    const chartData = data.timestamps.map((ts, i) => ({
        timestamp: ts.getTime(),
        [tempDataKey]: data[tempDataKey][i],
        corriente: data.corriente[i],
    }));

    const timeFormatter = (timestamp: number) => {
        return new Date(timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    };

    const handleDownload = useCallback(() => {
        if (chartRef.current === null) {
            return;
        }

        toJpeg(chartRef.current, {
            quality: 0.95,
            backgroundColor: '#27272a', // zinc-800
            filter: (node) => {
                // Exclude the download button from the image
                return !node.classList?.contains('chart-download-btn');
            }
        })
        .then((dataUrl) => {
            const link = document.createElement('a');
            const safeTitle = title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
            link.download = `chart_${safeTitle}.jpg`;
            link.href = dataUrl;
            link.click();
        })
        .catch((err) => {
            console.error('Chart download failed:', err);
            alert('Sorry, the chart could not be downloaded.');
        });
    }, [title]);


    return (
        <div className="relative h-80 w-full" ref={chartRef}>
            <button
                onClick={handleDownload}
                className="chart-download-btn absolute top-[-12px] right-[-8px] z-10 p-2 text-zinc-400 hover:text-white transition-colors"
                title="Download chart as JPG"
            >
                <DownloadIcon className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-semibold text-center text-white mb-4">{title}</h3>
            <ResponsiveContainer>
                <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(113, 113, 122, 0.3)" />
                    <XAxis 
                        dataKey="timestamp" 
                        tickFormatter={timeFormatter} 
                        stroke="#a1a1aa"
                        type="number"
                        domain={['dataMin', 'dataMax']}
                        tick={{ fill: '#a1a1aa' }}
                    />
                    <YAxis yAxisId="left" stroke={tempColor} label={{ value: 'Temp (°C)', angle: -90, position: 'insideLeft', fill: '#e4e4e7' }} tick={{ fill: tempColor }} />
                    <YAxis yAxisId="right" orientation="right" stroke="#eab308" label={{ value: 'Current (A)', angle: 90, position: 'insideRight', fill: '#e4e4e7' }} tick={{ fill: '#eab308' }} />
                    <Tooltip
                        contentStyle={{ backgroundColor: 'rgb(39 39 42 / 0.9)', border: '1px solid rgb(82 82 91)', borderRadius: '0.5rem' }}
                        labelFormatter={(label) => new Date(label).toLocaleString()}
                        cursor={{ stroke: '#a1a1aa', strokeWidth: 1, strokeDasharray: '3 3' }}
                    />
                    <Legend wrapperStyle={{ color: '#e4e4e7' }} />
                    <Line yAxisId="left" type="monotone" dataKey={tempDataKey} name={tempName} stroke={tempColor} dot={false} strokeWidth={2} />
                    <Line yAxisId="right" type="monotone" dataKey="corriente" name="Current" stroke="#eab308" strokeDasharray="5 5" dot={false} strokeWidth={1.5} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default CycleChart;