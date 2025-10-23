import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  LinearProgress,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  TrendingFlat,
  Memory,
  Speed,
  Storage,
  People,
  Timer,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

export interface MetricData {
  id: string;
  title: string;
  value: number;
  unit: string;
  maxValue?: number;
  status: 'healthy' | 'warning' | 'critical';
  trend: 'up' | 'down' | 'stable';
  trendValue: number;
  lastUpdated: Date;
}

interface MetricCardProps {
  metric: MetricData;
  index: number;
}

const getIcon = (id: string) => {
  const icons = {
    cpu: Speed,
    memory: Memory,
    disk: Storage,
    users: People,
    uptime: Timer,
  };
  const IconComponent = icons[id as keyof typeof icons] || Speed;
  return <IconComponent />;
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'healthy': return 'success';
    case 'warning': return 'warning';
    case 'critical': return 'error';
    default: return 'primary';
  }
};

const getTrendIcon = (trend: string) => {
  switch (trend) {
    case 'up': return <TrendingUp />;
    case 'down': return <TrendingDown />;
    case 'stable': return <TrendingFlat />;
    default: return <TrendingFlat />;
  }
};

const getTrendColor = (trend: string) => {
  switch (trend) {
    case 'up': return 'error.main';
    case 'down': return 'success.main';
    case 'stable': return 'text.secondary';
    default: return 'text.secondary';
  }
};

export const MetricCard: React.FC<MetricCardProps> = ({ metric, index }) => {
  const percentage = metric.maxValue ? (metric.value / metric.maxValue) * 100 : 0;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
      whileHover={{ y: -2 }}
    >
      <Card 
        sx={{ 
          height: '100%',
          position: 'relative',
          overflow: 'hidden',
          '&:hover': {
            boxShadow: (theme) => theme.palette.mode === 'dark' 
              ? '0 8px 25px rgba(0, 0, 0, 0.4)' 
              : '0 8px 25px rgba(0, 0, 0, 0.15)',
          },
        }}
      >
        <CardContent sx={{ pb: 2 }}>
          {/* Header */}
          <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
            <Box display="flex" alignItems="center" gap={1}>
              <Box 
                sx={{ 
                  color: `${getStatusColor(metric.status)}.main`,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {getIcon(metric.id)}
              </Box>
              <Typography variant="body2" color="text.secondary" fontWeight={500}>
                {metric.title}
              </Typography>
            </Box>
            <Chip
              label={metric.status.toUpperCase()}
              size="small"
              color={getStatusColor(metric.status) as any}
              variant="filled"
              sx={{ 
                fontSize: '0.7rem', 
                height: 20,
                fontWeight: 600,
              }}
            />
          </Box>

          {/* Main Value */}
          <Box mb={2}>
            <Typography 
              variant="h4" 
              component="div" 
              fontWeight="bold"
              sx={{ 
                fontSize: '2rem',
                lineHeight: 1.2,
              }}
            >
              {typeof metric.value === 'number' ? metric.value.toFixed(1) : metric.value}
              <Typography 
                component="span" 
                variant="body1" 
                color="text.secondary"
                sx={{ ml: 0.5, fontSize: '1rem' }}
              >
                {metric.unit}
              </Typography>
            </Typography>
          </Box>

          {/* Progress Bar (for percentage metrics) */}
          {metric.maxValue && (
            <Box mb={2}>
              <LinearProgress
                variant="determinate"
                value={Math.min(percentage, 100)}
                sx={{
                  height: 6,
                  borderRadius: 3,
                  backgroundColor: 'action.hover',
                  '& .MuiLinearProgress-bar': {
                    borderRadius: 3,
                    backgroundColor: 
                      percentage > 80 ? 'error.main' :
                      percentage > 60 ? 'warning.main' : 'success.main',
                  },
                }}
              />
              <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
                {percentage.toFixed(1)}% of {metric.maxValue}{metric.unit}
              </Typography>
            </Box>
          )}

          {/* Trend */}
          <Box display="flex" alignItems="center" justifyContent="space-between">
            <Box display="flex" alignItems="center" gap={0.5}>
              <Box 
                sx={{ 
                  color: getTrendColor(metric.trend),
                  display: 'flex',
                  alignItems: 'center',
                  fontSize: '1rem',
                }}
              >
                {getTrendIcon(metric.trend)}
              </Box>
              <Typography 
                variant="body2" 
                sx={{ 
                  color: getTrendColor(metric.trend),
                  fontWeight: 500,
                }}
              >
                {Math.abs(metric.trendValue).toFixed(1)}%
              </Typography>
              <Typography variant="caption" color="text.secondary">
                vs last hour
              </Typography>
            </Box>
            
            <Typography variant="caption" color="text.secondary">
              {metric.lastUpdated.toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit',
                hour12: false,
              })}
            </Typography>
          </Box>
        </CardContent>

        {/* Status indicator strip */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 3,
            backgroundColor: `${getStatusColor(metric.status)}.main`,
          }}
        />
      </Card>
    </motion.div>
  );
};