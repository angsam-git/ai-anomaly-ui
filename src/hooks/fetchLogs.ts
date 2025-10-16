import { useEffect, useState } from 'react';
import type { LogMessage } from '../types/LogMessage';

export const fetchLogs = (url: string) => {
    const [messages, setMessages] = useState<LogMessage[]>([]);
    const [isConnected, setIsConnected] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Fetch initial data
    useEffect(() => {
        fetch('http://localhost:8080/api/logs')
            .then(response => response.json())
            .then((data: LogMessage[]) => {
                setMessages(data);
            })
            .catch(err => {
                console.error('Failed to fetch initial data:', err);
            });
    }, []);

    useEffect(() => {
        const ws = new WebSocket(url);

        ws.onopen = () => {
            setIsConnected(true);
            setError(null);
        };

        ws.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data) as LogMessage;
                setMessages(prev => [...prev, data].slice(-1000));
            } catch (e) {
                setError('Failed to parse message');
            }
        };

        ws.onerror = () => {
            setError('WebSocket connection error');
            setIsConnected(false);
        };

        ws.onclose = () => {
            setIsConnected(false);
        };

        return () => {
            ws.close();
        };
    }, [url]);

    return { messages, isConnected, error };
};