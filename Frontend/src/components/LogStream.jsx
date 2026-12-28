import axios from 'axios';
import { Activity, AlertCircle, CheckCircle, Info } from 'lucide-react';
import { useEffect, useState } from 'react';

// const QUERY_SERVICE_URL = 'http://localhost:8083/api/analytics';
const QUERY_SERVICE_URL = 'https://log-query-service.onrender.com/api/analytics';


const LEVEL_STYLES = {
  ERROR: { bg: '#7F1D1D', border: '#EF4444', icon: AlertCircle, color: '#FCA5A5' },
  WARN: { bg: '#78350F', border: '#F59E0B', icon: AlertCircle, color: '#FCD34D' },
  INFO: { bg: '#064E3B', border: '#10B981', icon: CheckCircle, color: '#6EE7B7' },
  DEBUG: { bg: '#1E3A8A', border: '#3B82F6', icon: Info, color: '#93C5FD' }
};

export default function LogStream() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 3000); // Refresh every 3 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchLogs = async () => {
    try {
      const response = await axios.get(`${QUERY_SERVICE_URL}/logs?limit=100`);
      setLogs(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch logs", error);
    }
  };

  const filteredLogs = logs.filter(log => {
    const matchesFilter = filter === 'ALL' || log.logLevel === filter;
    const matchesSearch = searchTerm === '' || 
      log.message?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.serviceName?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  if (loading) return (
    <div style={{ padding: '2rem', textAlign: 'center', color: '#94A3B8' }}>
      Loading logs...
    </div>
  );

  return (
    <div style={{ backgroundColor: '#1E293B', borderRadius: '12px', border: '1px solid #334155', padding: '1.5rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
          <Activity size={20} style={{ color: '#3B82F6' }} />
          Live Log Stream
        </h3>
        <span style={{ color: '#94A3B8', fontSize: '0.875rem' }}>
          {filteredLogs.length} logs
        </span>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Search logs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            flex: 1,
            minWidth: '200px',
            padding: '0.625rem 1rem',
            backgroundColor: '#0F172A',
            border: '1px solid #334155',
            borderRadius: '8px',
            color: '#F8FAFC',
            fontSize: '0.875rem'
          }}
        />
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {['ALL', 'ERROR', 'WARN', 'INFO'].map(level => (
            <button
              key={level}
              onClick={() => setFilter(level)}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: filter === level ? '#3B82F6' : '#0F172A',
                color: filter === level ? 'white' : '#94A3B8',
                border: '1px solid #334155',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.875rem',
                fontWeight: '600'
              }}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* Log Table */}
      <div style={{ maxHeight: '500px', overflowY: 'auto', borderRadius: '8px', border: '1px solid #334155' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
          <thead style={{ backgroundColor: '#0F172A', position: 'sticky', top: 0 }}>
            <tr>
              <th style={{ padding: '0.75rem', textAlign: 'left', color: '#94A3B8', fontWeight: '600', borderBottom: '1px solid #334155' }}>Timestamp</th>
              <th style={{ padding: '0.75rem', textAlign: 'left', color: '#94A3B8', fontWeight: '600', borderBottom: '1px solid #334155' }}>Level</th>
              <th style={{ padding: '0.75rem', textAlign: 'left', color: '#94A3B8', fontWeight: '600', borderBottom: '1px solid #334155' }}>Service</th>
              <th style={{ padding: '0.75rem', textAlign: 'left', color: '#94A3B8', fontWeight: '600', borderBottom: '1px solid #334155' }}>Message</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.map((log, index) => {
              const style = LEVEL_STYLES[log.logLevel] || LEVEL_STYLES.INFO;
              const Icon = style.icon;
              
              return (
                <tr 
                  key={log.id || index}
                  style={{ 
                    backgroundColor: style.bg,
                    borderLeft: `4px solid ${style.border}`,
                    borderBottom: '1px solid #334155'
                  }}
                >
                  <td style={{ padding: '0.75rem', color: '#CBD5E1', fontFamily: 'monospace', fontSize: '0.8rem', whiteSpace: 'nowrap' }}>
                    {log.timestamp ? new Date(log.timestamp).toLocaleString() : 'N/A'}
                  </td>
                  <td style={{ padding: '0.75rem' }}>
                    <span style={{ 
                      display: 'inline-flex', 
                      alignItems: 'center', 
                      gap: '0.375rem',
                      padding: '0.25rem 0.625rem',
                      backgroundColor: style.border,
                      color: '#0F172A',
                      borderRadius: '4px',
                      fontWeight: '600',
                      fontSize: '0.75rem'
                    }}>
                      <Icon size={14} />
                      {log.logLevel}
                    </span>
                  </td>
                  <td style={{ padding: '0.75rem', color: '#F8FAFC', fontWeight: '500' }}>
                    {log.serviceName || 'Unknown'}
                  </td>
                  <td style={{ padding: '0.75rem', color: style.color, fontFamily: 'monospace', fontSize: '0.8rem' }}>
                    {log.message || log.rawText}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        
        {filteredLogs.length === 0 && (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#94A3B8' }}>
            No logs found
          </div>
        )}
      </div>

    </div>
  );
}