import { 
  Drawer, List, ListItem, ListItemButton, ListItemIcon, 
  ListItemText, Typography, Box, Avatar 
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/DashboardRounded';
import MapIcon from '@mui/icons-material/MapRounded';
import AnalyticsIcon from '@mui/icons-material/InsertChartRounded';
import SettingsIcon from '@mui/icons-material/SettingsRounded';
import LogoutIcon from '@mui/icons-material/LogoutRounded';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContex';

const menuItems = [
  { text: 'Overview', icon: <DashboardIcon />, path: '/dashboard' },
  { text: 'Live Map', icon: <MapIcon />, path: '/map' },
  { text: 'Analytics', icon: <AnalyticsIcon />, path: '/analytics' },
  { text: 'Settings', icon: <SettingsIcon />, path: '/settings' },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, user } = useAuth();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 280,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { 
            width: 280, 
            boxSizing: 'border-box',
            border: 'none',
            backgroundColor: 'background.default',
            padding: 2
        },
      }}
    >
      {/* App Logo Area */}
      <Box sx={{ mb: 4, mt: 2, px: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box sx={{ width: 40, height: 40, bgcolor: 'primary.main', borderRadius: '12px' }} />
        <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
          TrafficOpt
        </Typography>
      </Box>

      {/* Navigation Menu */}
      <List>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                onClick={() => navigate(item.path)}
                sx={{
                  borderRadius: '50px', // Pill shape active state
                  bgcolor: isActive ? 'primary.light' : 'transparent',
                  color: isActive ? 'primary.dark' : 'text.secondary',
                  '&:hover': { bgcolor: isActive ? 'primary.light' : 'rgba(0,0,0,0.04)' },
                }}
              >
                <ListItemIcon sx={{ 
                    color: isActive ? 'primary.dark' : 'text.secondary',
                    minWidth: 40 
                }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.text} primaryTypographyProps={{ fontWeight: isActive ? 700 : 500 }} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      {/* User Profile at Bottom */}
      <Box sx={{ mt: 'auto', bgcolor: '#fff', p: 2, borderRadius: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
           <Avatar sx={{ bgcolor: 'secondary.main' }}>U</Avatar>
           <Box>
               <Typography variant="subtitle2" fontWeight="bold">User</Typography>
               <Typography variant="caption" color="text.secondary">Admin</Typography>
           </Box>
        </Box>
        <ListItemButton onClick={logout} sx={{ borderRadius: '50px', mt: 1, color: 'error.main' }}>
            <ListItemIcon sx={{ minWidth: 40, color: 'error.main' }}><LogoutIcon /></ListItemIcon>
            <ListItemText primary="Log Out" />
        </ListItemButton>
      </Box>
    </Drawer>
  );
};

export default Sidebar;