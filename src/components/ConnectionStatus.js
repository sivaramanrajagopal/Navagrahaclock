import React, { useState, useEffect } from 'react';
import { supabase } from '../services/supabase';

const ConnectionStatus = () => {
  const [status, setStatus] = useState('checking');
  const [lastChecked, setLastChecked] = useState(null);
  const [connectionInfo, setConnectionInfo] = useState({});

  useEffect(() => {
    const checkConnection = async () => {
      try {
        setStatus('checking');

        if (!supabase) {
          setStatus('no-client');
          setConnectionInfo({ error: 'Supabase client not available' });
          return;
        }

        console.log('🔍 Testing Supabase connection...');

        // Test basic connection
        // eslint-disable-next-line no-unused-vars
        const { data, error, count } = await supabase
          .from('daily_gochar')
          .select('*', { count: 'exact', head: true });

        if (error) {
          console.error('❌ Supabase connection failed:', error);
          setStatus('error');
          setConnectionInfo({
            error: error.message,
            details: error.details,
            hint: error.hint
          });
        } else {
          console.log('✅ Supabase connection successful');
          setStatus('connected');
          setConnectionInfo({
            tableExists: true,
            recordCount: count || 0,
            url: supabase.supabaseUrl
          });
        }

        setLastChecked(new Date());
      } catch (err) {
        console.error('💥 Connection check failed:', err);
        setStatus('error');
        setConnectionInfo({ error: err.message });
        setLastChecked(new Date());
      }
    };

    checkConnection();

    // Check every 30 seconds
    const interval = setInterval(checkConnection, 30000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = () => {
    switch (status) {
      case 'connected': return '#10b981';
      case 'checking': return '#f59e0b';
      case 'error': case 'no-client': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'connected': return 'Connected';
      case 'checking': return 'Checking...';
      case 'no-client': return 'No Client';
      case 'error': return 'Error';
      default: return 'Unknown';
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'connected': return '✅';
      case 'checking': return '🔄';
      case 'error': case 'no-client': return '❌';
      default: return '❓';
    }
  };

  if (!process.env.NODE_ENV || process.env.NODE_ENV === 'production') {
    return null; // Don't show in production
  }

  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      background: 'rgba(0, 0, 0, 0.8)',
      color: 'white',
      padding: '12px 16px',
      borderRadius: '12px',
      fontSize: '12px',
      fontFamily: 'ui-monospace, monospace',
      zIndex: 1000,
      minWidth: '200px',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        marginBottom: '8px',
        fontSize: '14px',
        fontWeight: '600'
      }}>
        <span style={{ marginRight: '8px' }}>{getStatusIcon()}</span>
        <span>Supabase: </span>
        <span style={{ color: getStatusColor(), marginLeft: '4px' }}>
          {getStatusText()}
        </span>
      </div>

      {status === 'connected' && (
        <div style={{ fontSize: '11px', opacity: 0.8 }}>
          <div>Records: {connectionInfo.recordCount}</div>
        </div>
      )}

      {status === 'error' && connectionInfo.error && (
        <div style={{ fontSize: '11px', opacity: 0.8, color: '#fecaca' }}>
          <div>Error: {connectionInfo.error}</div>
          {connectionInfo.hint && (
            <div style={{ marginTop: '4px' }}>
              Hint: {connectionInfo.hint}
            </div>
          )}
        </div>
      )}

      {lastChecked && (
        <div style={{
          fontSize: '10px',
          opacity: 0.6,
          marginTop: '8px',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          paddingTop: '6px'
        }}>
          Last checked: {lastChecked.toLocaleTimeString()}
        </div>
      )}
    </div>
  );
};

export default ConnectionStatus;