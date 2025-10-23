import React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Box,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Error,
  Warning,
  Info,
  CheckCircle,
  Refresh,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

export interface LogEntry {
  id: string;
  timestamp: Date;
  level: 'INFO' | 'WARNING' | 'ERROR' | 'SUCCESS';
  message: string;
  source: string;
}

interface LogsTableProps {
  logs: LogEntry[];
  maxHeight?: number;
  onRefresh?: () => void;
}

const getLevelIcon = (level: string) => {
  switch (level) {
    case 'ERROR': return <Error />;
    case 'WARNING': return <Warning />;
    case 'SUCCESS': return <CheckCircle />;
    case 'INFO': return <Info />;
    default: return <Info />;
  }
};

const getLevelColor = (level: string) => {
  switch (level) {
    case 'ERROR': return 'error';
    case 'WARNING': return 'warning';
    case 'SUCCESS': return 'success';
    case 'INFO': return 'info';
    default: return 'default';
  }
};

export const LogsTable: React.FC<LogsTableProps> = ({ 
  logs, 
  maxHeight = 400,
  onRefresh 
}) => {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
    >
      <Card>
        <CardHeader
          title={
            <Box display="flex" alignItems="center" justifyContent="space-between">
              <Typography variant="h6" fontWeight="bold">
                System Event Logs
              </Typography>
              <Box display="flex" alignItems="center" gap={1}>
                <Typography variant="body2" color="text.secondary">
                  {logs.length} entries
                </Typography>
                {onRefresh && (
                  <Tooltip title="Refresh Logs">
                    <IconButton size="small" onClick={onRefresh}>
                      <Refresh fontSize="small" />
                    </IconButton>
                  </Tooltip>
                )}
              </Box>
            </Box>
          }
          sx={{ pb: 1 }}
        />
        <CardContent sx={{ pt: 0 }}>
          <TableContainer sx={{ maxHeight: maxHeight, overflowY: 'auto' }}>
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold', minWidth: 80 }}>
                    Time
                  </TableCell>
                  <TableCell sx={{ fontWeight: 'bold', minWidth: 100 }}>
                    Level
                  </TableCell>
                  <TableCell sx={{ fontWeight: 'bold', minWidth: 120 }}>
                    Source
                  </TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>
                    Message
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {logs.map((log) => (
                  <TableRow
                    key={log.id}
                    sx={{
                      '&:hover': {
                        backgroundColor: 'action.hover',
                      },
                    }}
                  >
                    <TableCell>
                      <Box>
                        <Typography variant="body2" fontWeight="500">
                          {formatTime(log.timestamp)}
                        </Typography>
                        <Typography 
                          variant="caption" 
                          color="text.secondary"
                          sx={{ fontSize: '0.7rem' }}
                        >
                          {formatDate(log.timestamp)}
                        </Typography>
                      </Box>
                    </TableCell>
                    
                    <TableCell>
                      <Chip
                        icon={getLevelIcon(log.level)}
                        label={log.level}
                        size="small"
                        color={getLevelColor(log.level) as any}
                        variant="filled"
                        sx={{
                          fontWeight: 500,
                          fontSize: '0.7rem',
                          '& .MuiChip-icon': {
                            fontSize: '0.9rem',
                          },
                        }}
                      />
                    </TableCell>
                    
                    <TableCell>
                      <Typography variant="body2" fontWeight="500">
                        {log.source}
                      </Typography>
                    </TableCell>
                    
                    <TableCell>
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          wordBreak: 'break-word',
                          lineHeight: 1.4,
                        }}
                      >
                        {log.message}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
                
                {logs.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                      <Typography variant="body2" color="text.secondary">
                        No log entries available
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </motion.div>
  );
};