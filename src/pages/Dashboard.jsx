import { Box, Typography, Grid, Card, CardContent, Button, IconButton, Chip } from '@mui/material';
import Sidebar from '../components/Sidebar';
import NotificationsIcon from '@mui/icons-material/NotificationsRounded';
import TrendingUpIcon from '@mui/icons-material/TrendingUpRounded';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCarRounded';
import WarningRoundedIcon from '@mui/icons-material/WarningRounded';

// A reusable expressive card component
const StatCard = ({ title, value, icon, color, trend }) => (
  <Card sx={{ height: '100%', bgcolor: color, position: 'relative', overflow: 'hidden' }}>
    <CardContent sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Typography variant="subtitle2" sx={{ opacity: 0.8 }}>{title}</Typography>
        <Box sx={{ p: 1, bgcolor: 'rgba(255,255,255,0.2)', borderRadius: '50%' }}>
            {icon}
        </Box>
      </Box>
      <Box>
          <Typography variant="h3" fontWeight="500">{value}</Typography>
          {trend && (
            <Chip 
                label={trend} 
                size="small" 
                sx={{ mt: 1, bgcolor: 'rgba(255,255,255,0.3)', fontWeight: 'bold' }} 
            />
          )}
      </Box>
    </CardContent>
  </Card>
);

const Dashboard = () => {
  return (
    <Box sx={{ display: 'flex', height: '100vh', bgcolor: 'background.default' }}>
      <Sidebar />
      
      {/* Main Content Area */}
      <Box component="main" sx={{ flexGrow: 1, p: 4, overflow: 'auto' }}>
        
        {/* Header Section */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
            <Box>
                <Typography variant="h4">Good Morning,</Typography>
                <Typography variant="body1" color="text.secondary">Here is what's happening on the roads today.</Typography>
            </Box>
            <IconButton sx={{ bgcolor: 'white', p: 1.5 }}>
                <NotificationsIcon />
            </IconButton>
        </Box>

        {/* Bento Grid Layout */}
        <Grid container spacing={3}>
            
            {/* 1. Large Main Card (Map Placeholder or Primary Action) */}
            <Grid item xs={12} md={8}>
                <Card sx={{ height: 300, bgcolor: '#e3ecf8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                     <Box textAlign="center">
                        <Typography variant="h5" color="primary.main" gutterBottom>
                            System Status: Optimal
                        </Typography>
                        <Button variant="contained" size="large" disableElevation>
                            View Live Traffic Map
                        </Button>
                     </Box>
                </Card>
            </Grid>

            {/* 2. Side Widget (Traffic Alerts) */}
            <Grid item xs={12} md={4}>
                <Card sx={{ height: 300, bgcolor: '#fff3e0' }}>
                    <CardContent>
                        <Box display="flex" alignItems="center" gap={1} mb={2}>
                            <WarningRoundedIcon color="warning" />
                            <Typography variant="h6">Active Alerts</Typography>
                        </Box>
                        <Box display="flex" flexDirection="column" gap={2}>
                            <Box p={2} bgcolor="white" borderRadius={3}>
                                <Typography variant="subtitle2" fontWeight="bold">Congestion: Sector 15</Typography>
                                <Typography variant="caption" color="text.secondary">Avg speed: 12km/h</Typography>
                            </Box>
                            <Box p={2} bgcolor="white" borderRadius={3}>
                                <Typography variant="subtitle2" fontWeight="bold">Signal Fault: MG Road</Typography>
                                <Typography variant="caption" color="text.secondary">Technician assigned</Typography>
                            </Box>
                        </Box>
                    </CardContent>
                </Card>
            </Grid>

            {/* 3. Stat Cards Row */}
            <Grid item xs={12} sm={4}>
                <StatCard 
                    title="Total Traffic Volume" 
                    value="12.5k" 
                    icon={<DirectionsCarIcon />} 
                    color="#c3e7dd" // Pastel Green
                    trend="+12% vs last hr"
                />
            </Grid>
            <Grid item xs={12} sm={4}>
                <StatCard 
                    title="Avg Congestion" 
                    value="42%" 
                    icon={<TrendingUpIcon />} 
                    color="#f8dcd0" // Pastel Red/Orange
                    trend="Moderate"
                />
            </Grid>
            <Grid item xs={12} sm={4}>
                <StatCard 
                    title="Active Sensors" 
                    value="142" 
                    icon={<WarningRoundedIcon />} 
                    color="#dce1ff" // Pastel Purple
                    trend="All Systems Go"
                />
            </Grid>
        </Grid>

      </Box>
    </Box>
  );
};

export default Dashboard;