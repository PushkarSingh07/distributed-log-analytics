import { Activity, AlertCircle, Clock, Database, RefreshCw, Server, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import LogStream from '../components/LogStream';
import { fetchAnalytics, sendTestLog } from '../services/api';

const COLORS = {
  ERROR: '#EF4444',
  WARN: '#F59E0B',
  INFO: '#10B981',
  DEBUG: '#3B82F6'
};

const SERVICE_COLORS = ['#8B5CF6', '#EC4899', '#14B8A6', '#F97316', '#06B6D4'];

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 5000); // Auto-refresh every 5s
    return () => clearInterval(interval);
  }, []);

  const loadData = async () => {
    try {
      const analyticsData = await fetchAnalytics();
      setData(analyticsData);
      setLastUpdated(new Date());
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch analytics", error);
    }
  };

  const handleGenerateLog = async () => {
    const levels = ['INFO', 'WARN', 'ERROR'];
    const services = ['AuthService', 'PaymentService', 'OrderService', 'InventoryService', 'NotificationService'];
    const randomLevel = levels[Math.floor(Math.random() * levels.length)];
    const randomService = services[Math.floor(Math.random() * services.length)];
    const messages = {
      'INFO': ['User logged in', 'Cache refreshed', 'Health check passed'],
      'WARN': ['High memory usage', 'Slow query detected', 'Rate limit approaching'],
      'ERROR': ['Database timeout', 'Invalid token', 'Payment failed']
    };
    const msg = messages[randomLevel][Math.floor(Math.random() * messages[randomLevel].length)];
    const time = new Date().toISOString().replace('T', ' ').substring(0, 19);
    
    await sendTestLog(`${time} [${randomLevel}] [${randomService}] ${msg}`);
    loadData(); // Refresh data immediately
  };

  if (loading || !data) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#0F172A', color: '#94A3B8', fontFamily: 'system-ui' }}>
      <div style={{ textAlign: 'center' }}>
        <RefreshCw size={48} style={{ margin: '0 auto 1rem', animation: 'spin 1s linear infinite' }} />
        <p>Loading Analytics Dashboard...</p>
      </div>
    </div>
  );

  const levelData = Object.entries(data.logsByLevel || {}).map(([name, value]) => ({ 
    name, 
    value, 
    fill: COLORS[name] || '#6B7280' 
  }));
  
  const serviceData = Object.entries(data.logsByService || {}).map(([name, value], index) => ({ 
    name, 
    value, 
    fill: SERVICE_COLORS[index % SERVICE_COLORS.length] 
  }));

  const errorCount = data.logsByLevel?.ERROR || 0;
  const warnCount = data.logsByLevel?.WARN || 0;
  const infoCount = data.logsByLevel?.INFO || 0;
  const errorRate = data.totalLogs > 0 ? ((errorCount / data.totalLogs) * 100).toFixed(2) : 0;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0F172A', color: '#F8FAFC', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      
      {/* Header */}
      <div style={{ backgroundColor: '#1E293B', borderBottom: '1px solid #334155', padding: '1.5rem 2rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 'bold', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Activity size={28} style={{ color: '#3B82F6' }} />
              Distributed Log Analytics
            </h1>
            <p style={{ color: '#94A3B8', margin: '0.5rem 0 0 0', fontSize: '0.875rem' }}>
              Real-time microservice monitoring • Last updated: {lastUpdated.toLocaleTimeString()}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              onClick={handleGenerateLog}
              style={{ padding: '0.625rem 1.25rem', backgroundColor: '#10B981', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 4px 6px rgba(16, 185, 129, 0.3)' }}
            >
              <Zap size={18} />
              Generate Test Log
            </button>
            <button 
              onClick={loadData}
              style={{ padding: '0.625rem 1.25rem', backgroundColor: '#3B82F6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <RefreshCw size={18} />
              Refresh
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem' }}>
        
        {/* Stats Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          
          <div style={{ backgroundColor: '#1E293B', padding: '1.5rem', borderRadius: '12px', border: '1px solid #334155' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div>
                <p style={{ color: '#94A3B8', fontSize: '0.875rem', margin: 0, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Logs</p>
                <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: '0.5rem 0 0 0', color: '#F8FAFC' }}>{data.totalLogs}</h2>
              </div>
              <Database size={32} style={{ color: '#3B82F6' }} />
            </div>
          </div>

          <div style={{ backgroundColor: '#1E293B', padding: '1.5rem', borderRadius: '12px', border: '1px solid #334155' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div>
                <p style={{ color: '#94A3B8', fontSize: '0.875rem', margin: 0, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Error Rate</p>
                <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: '0.5rem 0 0 0', color: '#EF4444' }}>{errorRate}%</h2>
              </div>
              <AlertCircle size={32} style={{ color: '#EF4444' }} />
            </div>
          </div>

          <div style={{ backgroundColor: '#1E293B', padding: '1.5rem', borderRadius: '12px', border: '1px solid #334155' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div>
                <p style={{ color: '#94A3B8', fontSize: '0.875rem', margin: 0, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Active Services</p>
                <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: '0.5rem 0 0 0', color: '#10B981' }}>{Object.keys(data.logsByService || {}).length}</h2>
              </div>
              <Server size={32} style={{ color: '#10B981' }} />
            </div>
          </div>

          <div style={{ backgroundColor: '#1E293B', padding: '1.5rem', borderRadius: '12px', border: '1px solid #334155' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div>
                <p style={{ color: '#94A3B8', fontSize: '0.875rem', margin: 0, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Warnings</p>
                <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: '0.5rem 0 0 0', color: '#F59E0B' }}>{warnCount}</h2>
              </div>
              <Clock size={32} style={{ color: '#F59E0B' }} />
            </div>
          </div>

        </div>

        {/* Charts Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          
          {/* Logs by Level (Donut Chart) */}
          <div style={{ backgroundColor: '#1E293B', padding: '1.5rem', borderRadius: '12px', border: '1px solid #334155' }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 1.5rem 0' }}>
              <AlertCircle size={20} style={{ color: '#EF4444' }} />
              Logs by Severity Level
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={levelData} cx="50%" cy="50%" innerRadius={70} outerRadius={110} paddingAngle={5} dataKey="value">
                  {levelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1E293B', border: '1px solid #334155', borderRadius: '8px', color: '#F8FAFC' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Logs by Service (Bar Chart) */}
          <div style={{ backgroundColor: '#1E293B', padding: '1.5rem', borderRadius: '12px', border: '1px solid #334155' }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 1.5rem 0' }}>
              <Server size={20} style={{ color: '#10B981' }} />
              Logs by Microservice
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={serviceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94A3B8" style={{ fontSize: '12px' }} />
                <YAxis stroke="#94A3B8" style={{ fontSize: '12px' }} />
                <Tooltip contentStyle={{ backgroundColor: '#1E293B', border: '1px solid #334155', borderRadius: '8px', color: '#F8FAFC' }} />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {serviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* Live Log Stream Component */}
        <div style={{ marginTop: '2rem' }}>
          <LogStream />
        </div>

      </div>
    </div>
  );
}