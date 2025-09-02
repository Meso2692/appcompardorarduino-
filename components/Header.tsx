
import React from 'react';

const Header: React.FC = () => (
    <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight uppercase">
            Comparative Equipment Dashboard
        </h1>
        <p className="mt-3 text-lg text-gray-400 max-w-3xl mx-auto">
            Upload data from two machines to analyze and compare their performance.
        </p>
        <p className="mt-2 text-sm text-gray-500 fst-italic max-w-3xl mx-auto">
            <strong>Tip:</strong> Click on series names (e.g., "Current") in the chart legends to toggle their visibility.
        </p>
    </div>
);

export default Header;