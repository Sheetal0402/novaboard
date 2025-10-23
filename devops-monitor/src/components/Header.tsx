import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Chip,
  Tooltip,
} from '@mui/material';
import {
  DarkMode,
  LightMode,
  Refresh,
  Timeline,
} from '@mui/icons-material';
import { useTheme } from '../theme/ThemeProvider';
import { motion } from 'framer-motion';

interface HeaderProps {
  lastUpdated: Date;
  onRefresh: () => void;
}

export const Header: React.FC<HeaderProps> = ({ lastUpdated, onRefresh }) => {
  const { darkMode, toggleDarkMode } = useTheme();

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <AppBar 
      position="fixed" 
      elevation={1}
      sx={{ 
        zIndex: (theme) => theme.zIndex.drawer + 1,
        backdropFilter: 'blur(8px)',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box display="flex" alignItems="center" gap={2}>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Timeline color="primary" sx={{ fontSize: 32 }} />
          </motion.div>
          <Typography 
            variant="h6" 
            component="h1" 
            fontWeight="bold"
            sx={{ 
              background: 'linear-gradient(45deg, #4CAF50 30%, #66BB6A 90%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            NovaBoard
          </Typography>
          <Chip
            label="LIVE"
            size="small"
            color="success"
            variant="filled"
            sx={{
              animation: 'pulse 2s infinite',
              '@keyframes pulse': {
                '0%': { opacity: 1 },
                '50%': { opacity: 0.6 },
                '100%': { opacity: 1 },
              },
            }}
          />
        </Box>

        <Box display="flex" alignItems="center" gap={1}>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Chip
              label={`Last update: ${formatTime(lastUpdated)}`}
              variant="outlined"
              size="small"
              color="primary"
            />
          </motion.div>
          
          <Tooltip title="Refresh Data">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <IconButton 
                onClick={onRefresh} 
                color="primary"
                sx={{ 
                  '&:hover': { 
                    backgroundColor: 'primary.main',
                    color: 'white',
                  },
                }}
              >
                <Refresh />
              </IconButton>
            </motion.div>
          </Tooltip>

          <Tooltip title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <IconButton 
                onClick={toggleDarkMode} 
                color="primary"
                sx={{ 
                  '&:hover': { 
                    backgroundColor: 'primary.main',
                    color: 'white',
                  },
                }}
              >
                {darkMode ? <LightMode /> : <DarkMode />}
              </IconButton>
            </motion.div>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
};