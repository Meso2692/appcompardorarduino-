
import * as XLSX from 'xlsx';
import { RawDataRow, ProcessedData } from '../types';

export const processXlsxFile = (file: File): Promise<Omit<ProcessedData, 'filename'>> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        
        reader.onload = (e: ProgressEvent<FileReader>) => {
            try {
                if (!e.target || !e.target.result) {
                    throw new Error("Failed to read file.");
                }

                const workbook = XLSX.read(e.target.result, { type: 'array', cellDates: true });
                const sheetName = workbook.SheetNames[0];
                const jsonData = XLSX.utils.sheet_to_json<RawDataRow>(workbook.Sheets[sheetName]);

                if (jsonData.length === 0) {
                    throw new Error("The file is empty or has no data.");
                }
                
                const requiredColumns = ['Fecha', 'Hora', 'Temp_Calor_C', 'Temp_Frio_C', 'Corriente_A'];
                const firstRow = jsonData[0];
                const missingColumns = requiredColumns.filter(col => !(col in firstRow));

                if (missingColumns.length > 0) {
                    throw new Error(`Missing required columns: ${missingColumns.join(', ')}`);
                }

                const processedData: Omit<ProcessedData, 'filename'> = {
                    timestamps: [],
                    tempCalor: [],
                    tempFrio: [],
                    corriente: []
                };

                jsonData.forEach(row => {
                    if (row.Fecha instanceof Date && row.Hora instanceof Date) {
                        const combinedTimestamp = new Date(
                            row.Fecha.getFullYear(),
                            row.Fecha.getMonth(),
                            row.Fecha.getDate(),
                            row.Hora.getHours(),
                            row.Hora.getMinutes(),
                            row.Hora.getSeconds()
                        );
                        processedData.timestamps.push(combinedTimestamp);
                        processedData.tempCalor.push(parseFloat(String(row.Temp_Calor_C)));
                        processedData.tempFrio.push(parseFloat(String(row.Temp_Frio_C)));
                        processedData.corriente.push(parseFloat(String(row.Corriente_A)));
                    }
                });

                if (processedData.timestamps.length === 0) {
                    throw new Error("No valid date/time rows found in the file.");
                }

                resolve(processedData);

            } catch (error) {
                reject(error);
            }
        };

        reader.onerror = (error) => {
            reject(new Error("File reading failed: " + error));
        };

        reader.readAsArrayBuffer(file);
    });
};
