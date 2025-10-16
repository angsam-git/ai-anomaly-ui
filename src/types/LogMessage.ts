export interface Log {
    timestamp: number;
    endpoint: string;
    method: string;
    status: number;
    responseTimeMs: number;
    queryParamCount: number;
    headerCount: number;
    responseSizeBytes: number;
    requestId: string;
}

export interface LogMessage {
    log: Log;
    error: number;
    anomaly: boolean;
}