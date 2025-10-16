import './App.css'
import { LogChart } from './components/LogChart'
import { fetchLogs } from './hooks/fetchLogs'

function App() {
  const { messages, isConnected, error } = fetchLogs('ws://localhost:8080/logs');

  return (
    <div className="p-4 md:p-10 mx-auto max-w-7xl">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-800">API Anomaly Dashboard</h1>
      
      <div className="mb-4 bg-white p-4 rounded-lg shadow">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
          <span>{isConnected ? 'Connected' : 'Disconnected'}</span>
        </div>
        {error && <p className="text-red-500 mt-2">{error}</p>}
      </div>

      <div className="space-y-6">
        <div className="min-h-[500px]">
          <LogChart data={messages} />
        </div>
      </div>
    </div>
  )
}

export default App
