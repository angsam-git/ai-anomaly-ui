import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import type { LogMessage } from '../types/LogMessage';

interface LogChartProps {
    data: LogMessage[];
}

export const LogChart = ({ data }: LogChartProps) => {
    const initialData = [
        { time: '00:00', requests: 0, anomalies: 0 }
    ];

    // Process actual data if available
    const processedData = data.length > 0 ? 
        Object.values(data.reduce((acc: Record<string, { time: string; requests: number; anomalies: number }>, item) => {
            const date = new Date(item.log.timestamp);
            const timeKey = `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
            
            if (!acc[timeKey]) {
                acc[timeKey] = {
                    time: timeKey,
                    requests: 0,
                    anomalies: 0
                };
            }
            
            acc[timeKey].requests += 1;
            if (item.anomaly) {
                acc[timeKey].anomalies += 1;
            }
            
            return acc;
        }, {})).sort((a, b) => a.time.localeCompare(b.time))
        : initialData;

    return (
        <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-6">Requests per Minute</h2>
            <BarChart
                width={1100}
                height={500}
                data={processedData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="requests" fill="#8bb0ffff" name="Total Requests" />
                <Bar dataKey="anomalies" fill="#a50000ff" name="Anomalies" />
            </BarChart>
        </div>
    );
};