import React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Box,
  Chip,
  useTheme,
} from '@mui/material';
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import { motion } from 'framer-motion';

export interface ChartDataPoint {
  timestamp: string;
  cpu: number;
  memory: number;
  disk: number;
  time: string;
}

interface LineChartProps {
  data: ChartDataPoint[];
  title: string;
  height?: number;
}

export const LineChart: React.FC<LineChartProps> = ({ 
  data, 
  title, 
  height = 400 
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <Box
          sx={{
            backgroundColor: 'background.paper',
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: 2,
            p: 2,
            boxShadow: theme.shadows[8],
          }}
        >
          <Typography variant="body2" sx={{ mb: 1 }}>
            {label}
          </Typography>
          {payload.map((entry: any, index: number) => (
            <Typography 
              key={index}
              variant="body2" 
              sx={{ color: entry.color, fontWeight: 500 }}
            >
              {entry.name}: {entry.value.toFixed(1)}%
            </Typography>
          ))}
        </Box>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
    >
      <Card sx={{ height: height + 100 }}>
        <CardHeader
          title={
            <Box display="flex" alignItems="center" justifyContent="space-between">
              <Typography variant="h6" fontWeight="bold">
                {title}
              </Typography>
              <Box display="flex" gap={1}>
                <Chip
                  label="CPU"
                  size="small"
                  sx={{ 
                    backgroundColor: theme.palette.primary.main,
                    color: 'white',
                    fontWeight: 500,
                  }}
                />
                <Chip
                  label="Memory"
                  size="small"
                  sx={{ 
                    backgroundColor: theme.palette.secondary.main,
                    color: 'white',
                    fontWeight: 500,
                  }}
                />
                <Chip
                  label="Disk I/O"
                  size="small"
                  sx={{ 
                    backgroundColor: theme.palette.error.main,
                    color: 'white',
                    fontWeight: 500,
                  }}
                />
              </Box>
            </Box>
          }
          sx={{ pb: 1 }}
        />
        <CardContent sx={{ pt: 0, height: height }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="cpuGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={theme.palette.primary.main} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={theme.palette.primary.main} stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="memoryGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={theme.palette.secondary.main} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={theme.palette.secondary.main} stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="diskGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={theme.palette.error.main} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={theme.palette.error.main} stopOpacity={0}/>
                </linearGradient>
              </defs>
              
              <CartesianGrid 
                strokeDasharray="3 3" 
                stroke={isDark ? '#333' : '#e0e0e0'}
                opacity={0.3}
              />
              
              <XAxis 
                dataKey="time"
                axisLine={false}
                tickLine={false}
                tick={{ 
                  fontSize: 12, 
                  fill: theme.palette.text.secondary 
                }}
                interval="preserveStartEnd"
              />
              
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ 
                  fontSize: 12, 
                  fill: theme.palette.text.secondary 
                }}
                domain={[0, 100]}
                tickFormatter={(value) => `${value}%`}
              />
              
              <Tooltip content={<CustomTooltip />} />
              
              <Area
                type="monotone"
                dataKey="cpu"
                stroke={theme.palette.primary.main}
                strokeWidth={3}
                fill="url(#cpuGradient)"
                name="CPU Usage"
              />
              
              <Area
                type="monotone"
                dataKey="memory"
                stroke={theme.palette.secondary.main}
                strokeWidth={3}
                fill="url(#memoryGradient)"
                name="Memory Usage"
              />
              
              <Area
                type="monotone"
                dataKey="disk"
                stroke={theme.palette.error.main}
                strokeWidth={3}
                fill="url(#diskGradient)"
                name="Disk I/O"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </motion.div>
  );
};