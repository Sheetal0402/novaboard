import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Box,
  Chip,
  Alert,
  Paper,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Psychology,
  TrendingUp,
  Security,
  Speed,
  Refresh,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

interface AiInsight {
  id: string;
  type: 'anomaly' | 'optimization' | 'security' | 'performance';
  severity: 'low' | 'medium' | 'high';
  title: string;
  description: string;
  timestamp: Date;
  confidence: number;
}

interface AiPanelProps {
  insights?: AiInsight[];
}

const getInsightIcon = (type: string) => {
  switch (type) {
    case 'anomaly': return <TrendingUp />;
    case 'security': return <Security />;
    case 'performance': return <Speed />;
    case 'optimization': return <Psychology />;
    default: return <Psychology />;
  }
};

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'high': return 'error';
    case 'medium': return 'warning';
    case 'low': return 'info';
    default: return 'info';
  }
};

const mockInsights: AiInsight[] = [
  {
    id: '1',
    type: 'anomaly',
    severity: 'medium',
    title: 'CPU Spike Detected',
    description: 'AI detected abnormal CPU usage spike at 14:03. Pattern suggests potential memory leak in application process.',
    timestamp: new Date(),
    confidence: 87,
  },
  {
    id: '2',
    type: 'optimization',
    severity: 'low',
    title: 'Resource Optimization Opportunity',
    description: 'Memory allocation patterns suggest 15% efficiency improvement possible through cache optimization.',
    timestamp: new Date(Date.now() - 300000), // 5 minutes ago
    confidence: 73,
  },
  {
    id: '3',
    type: 'security',
    severity: 'high',
    title: 'Unusual Login Pattern',
    description: 'Multiple failed authentication attempts detected from IP range 192.168.1.x. Recommend immediate review.',
    timestamp: new Date(Date.now() - 600000), // 10 minutes ago
    confidence: 94,
  },
];

export const AiPanel: React.FC<AiPanelProps> = ({ insights = mockInsights }) => {
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
    >
      <Card sx={{ height: '100%' }}>
        <CardHeader
          title={
            <Box display="flex" alignItems="center" justifyContent="space-between">
              <Box display="flex" alignItems="center" gap={1}>
                <Psychology color="primary" />
                <Typography variant="h6" fontWeight="bold">
                  AI Insights
                </Typography>
                <Chip
                  label="BETA"
                  size="small"
                  color="primary"
                  variant="outlined"
                  sx={{ fontSize: '0.7rem', height: 20 }}
                />
              </Box>
              <Tooltip title="Refresh AI Analysis">
                <IconButton 
                  size="small" 
                  onClick={handleRefresh}
                  disabled={refreshing}
                  sx={{
                    animation: refreshing ? 'spin 1s linear infinite' : 'none',
                    '@keyframes spin': {
                      '0%': { transform: 'rotate(0deg)' },
                      '100%': { transform: 'rotate(360deg)' },
                    },
                  }}
                >
                  <Refresh fontSize="small" />
                </IconButton>
              </Tooltip>
            </Box>
          }
          sx={{ pb: 1 }}
        />
        
        <CardContent sx={{ pt: 0 }}>
          <Box display="flex" flexDirection="column" gap={2}>
            {insights.map((insight, index) => (
              <motion.div
                key={insight.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 2,
                    backgroundColor: 'background.default',
                    '&:hover': {
                      borderColor: `${getSeverityColor(insight.severity)}.main`,
                      backgroundColor: 'background.paper',
                    },
                    transition: 'all 0.2s ease-in-out',
                  }}
                >
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <Box
                      sx={{
                        color: `${getSeverityColor(insight.severity)}.main`,
                        mt: 0.5,
                      }}
                    >
                      {getInsightIcon(insight.type)}
                    </Box>
                    
                    <Box flexGrow={1}>
                      <Box display="flex" alignItems="center" gap={1} mb={1}>
                        <Typography variant="body1" fontWeight="bold">
                          {insight.title}
                        </Typography>
                        <Chip
                          label={insight.severity.toUpperCase()}
                          size="small"
                          color={getSeverityColor(insight.severity) as any}
                          variant="filled"
                          sx={{ fontSize: '0.65rem', height: 18 }}
                        />
                      </Box>
                      
                      <Typography 
                        variant="body2" 
                        color="text.secondary"
                        sx={{ mb: 1, lineHeight: 1.4 }}
                      >
                        {insight.description}
                      </Typography>
                      
                      <Box display="flex" alignItems="center" justifyContent="space-between">
                        <Typography variant="caption" color="text.secondary">
                          {formatTime(insight.timestamp)}
                        </Typography>
                        <Box display="flex" alignItems="center" gap={0.5}>
                          <Typography variant="caption" color="text.secondary">
                            Confidence:
                          </Typography>
                          <Chip
                            label={`${insight.confidence}%`}
                            size="small"
                            variant="outlined"
                            color={insight.confidence > 80 ? 'success' : 'default'}
                            sx={{ fontSize: '0.65rem', height: 18 }}
                          />
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                </Paper>
              </motion.div>
            ))}

            {insights.length === 0 && (
              <Alert severity="info" sx={{ mt: 2 }}>
                <Typography variant="body2">
                  AI analysis is running in the background. Insights will appear here as they are detected.
                </Typography>
              </Alert>
            )}

            <Box sx={{ mt: 2, p: 2, backgroundColor: 'action.hover', borderRadius: 2 }}>
              <Typography variant="caption" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                💡 AI continuously monitors system metrics and user behavior patterns to provide 
                intelligent insights and proactive recommendations for system optimization and security.
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
};