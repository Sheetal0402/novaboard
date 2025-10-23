import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Toolbar,
  useMediaQuery,
  useTheme,
  IconButton,
} from '@mui/material';
import { Menu } from '@mui/icons-material';
import { Header } from '../components/Header';
import { Sidebar } from '../components/Sidebar';
import { MetricCard } from '../components/MetricCard';
import { LineChart } from '../components/LineChart';
import { LogsTable } from '../components/LogsTable';
import type { MetricData } from '../components/MetricCard';
import type { ChartDataPoint } from '../components/LineChart';
import type { LogEntry } from '../components/LogsTable';
import { AiPanel } from '../components/AiPanel';

// Mock data generators
const generateMetricData = (): MetricData[] => {
  const now = new Date();
  return [
    {
      id: 'cpu',
      title: 'CPU Usage',
      value: 45 + Math.random() * 30,
      unit: '%',
      maxValue: 100,
      status: Math.random() > 0.7 ? 'warning' : 'healthy',
      trend: Math.random() > 0.5 ? 'up' : 'down',
      trendValue: Math.random() * 15,
      lastUpdated: now,
    },
    {
      id: 'memory',
      title: 'Memory Usage',
      value: 62 + Math.random() * 25,
      unit: '%',
      maxValue: 100,
      status: Math.random() > 0.8 ? 'critical' : 'healthy',
      trend: Math.random() > 0.6 ? 'up' : 'stable',
      trendValue: Math.random() * 10,
      lastUpdated: now,
    },
    {
      id: 'disk',
      title: 'Disk Usage',
      value: 78 + Math.random() * 15,
      unit: '%',
      maxValue: 100,
      status: Math.random() > 0.9 ? 'warning' : 'healthy',
      trend: 'up',
      trendValue: Math.random() * 5,
      lastUpdated: now,
    },
    {
      id: 'users',
      title: 'Active Users',
      value: Math.floor(150 + Math.random() * 50),
      unit: '',
      status: 'healthy',
      trend: 'stable',
      trendValue: Math.random() * 8,
      lastUpdated: now,
    },
    {
      id: 'uptime',
      title: 'System Uptime',
      value: 99.8 + Math.random() * 0.2,
      unit: '%',
      status: 'healthy',
      trend: 'stable',
      trendValue: 0.1,
      lastUpdated: now,
    },
  ];
};

const generateChartData = (existingData: ChartDataPoint[]): ChartDataPoint[] => {
  const now = new Date();
  const newPoint: ChartDataPoint = {
    timestamp: now.toISOString(),
    cpu: 45 + Math.random() * 30,
    memory: 62 + Math.random() * 25,
    disk: 15 + Math.random() * 20,
    time: now.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }),
  };

  const updatedData = [...existingData, newPoint];
  // Keep only last 20 data points for performance
  return updatedData.slice(-20);
};

const generateLogEntry = (): LogEntry => {
  const levels: Array<'INFO' | 'WARNING' | 'ERROR' | 'SUCCESS'> = ['INFO', 'WARNING', 'ERROR', 'SUCCESS'];
  const sources = ['Auth Service', 'Database', 'API Gateway', 'Load Balancer', 'Cache Layer'];
  const messages = [
    'User authentication successful',
    'Database connection pool size increased',
    'High memory usage detected in service worker',
    'SSL certificate renewal completed',
    'API rate limit exceeded for client',
    'Backup process completed successfully',
    'Network latency spike detected',
    'Container health check passed',
    'Disk space usage threshold reached',
    'Security scan completed - no threats found',
  ];

  return {
    id: Math.random().toString(36).substr(2, 9),
    timestamp: new Date(),
    level: levels[Math.floor(Math.random() * levels.length)],
    message: messages[Math.floor(Math.random() * messages.length)],
    source: sources[Math.floor(Math.random() * sources.length)],
  };
};

export const Dashboard: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [metrics, setMetrics] = useState<MetricData[]>(() => generateMetricData());
  const [chartData, setChartData] = useState<ChartDataPoint[]>(() => {
    // Generate initial 10 data points
    const initialData: ChartDataPoint[] = [];
    for (let i = 9; i >= 0; i--) {
      const time = new Date(Date.now() - i * 30000); // 30 seconds apart
      initialData.push({
        timestamp: time.toISOString(),
        cpu: 45 + Math.random() * 30,
        memory: 62 + Math.random() * 25,
        disk: 15 + Math.random() * 20,
        time: time.toLocaleTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }),
      });
    }
    return initialData;
  });
  const [logs, setLogs] = useState<LogEntry[]>(() => {
    // Generate initial log entries
    const initialLogs: LogEntry[] = [];
    for (let i = 0; i < 15; i++) {
      const log = generateLogEntry();
      log.timestamp = new Date(Date.now() - i * 120000); // 2 minutes apart
      initialLogs.push(log);
    }
    return initialLogs.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  });

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleViewChange = (view: string) => {
    setActiveView(view);
    if (isMobile) {
      setMobileOpen(false);
    }
  };

  const handleRefresh = () => {
    setMetrics(generateMetricData());
    setLastUpdated(new Date());
  };

  const addNewLogEntry = () => {
    const newLog = generateLogEntry();
    setLogs(prevLogs => [newLog, ...prevLogs.slice(0, 49)]); // Keep only 50 logs
  };

  // Real-time data updates every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(generateMetricData());
      setChartData(prevData => generateChartData(prevData));
      setLastUpdated(new Date());
      
      // Add new log entry occasionally
      if (Math.random() > 0.7) {
        addNewLogEntry();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Header lastUpdated={lastUpdated} onRefresh={handleRefresh} />
      
      <Sidebar
        mobileOpen={mobileOpen}
        onDrawerToggle={handleDrawerToggle}
        activeView={activeView}
        onViewChange={handleViewChange}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - 240px)` },
          backgroundColor: 'background.default',
          minHeight: '100vh',
        }}
      >
        <Toolbar />
        
        {/* Mobile menu button */}
        {isMobile && (
          <Box sx={{ p: 2, pb: 0 }}>
            <IconButton onClick={handleDrawerToggle}>
              <Menu />
            </IconButton>
          </Box>
        )}

        <Container maxWidth="xl" sx={{ py: 4 }}>
          {/* Metrics Cards */}
          <Box 
            sx={{ 
              display: 'grid', 
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                md: 'repeat(3, 1fr)',
                lg: 'repeat(5, 1fr)',
              },
              gap: 3,
              mb: 4,
            }}
          >
            {metrics.map((metric, index) => (
              <MetricCard key={metric.id} metric={metric} index={index} />
            ))}
          </Box>

          {/* Charts and AI Panel */}
          <Box 
            sx={{ 
              display: 'grid', 
              gridTemplateColumns: {
                xs: '1fr',
                lg: '2fr 1fr',
              },
              gap: 3,
              mb: 4,
            }}
          >
            <LineChart 
              data={chartData}
              title="Real-time System Metrics"
              height={400}
            />
            <AiPanel />
          </Box>

          {/* Logs Table */}
          <Box>
            <LogsTable 
              logs={logs}
              maxHeight={400}
              onRefresh={addNewLogEntry}
            />
          </Box>
        </Container>
      </Box>
    </Box>
  );
};