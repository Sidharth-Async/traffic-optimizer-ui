import { Box, Typography, Grid, Card, CardContent, Button, IconButton, Chip, Avatar, Stack } from '@mui/material';
import Sidebar from '../components/Sidebar';
import NotificationsIcon from '@mui/icons-material/NotificationsRounded';
import ElectricBoltIcon from '@mui/icons-material/ElectricBoltRounded';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCarRounded';
import SpeedIcon from '@mui/icons-material/SpeedRounded';
import ArrowForwardIcon from '@mui/icons-material/ArrowForwardRounded';

const Home = () => {
  return (
    <Box sx={{ display: 'flex', height: '100vh', bgcolor: '#f0f4f8' }}>
      <Sidebar />
      
      {/* Scrollable Main Area */}
      <Box component="main" sx={{ flexGrow: 1, p: 4, overflow: 'auto' }}>
        
        {/* Top Bar */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 5 }}>
            <Box>
                <Typography variant="h3" fontWeight="800" sx={{ letterSpacing: '-1px', color: '#1a1c1e' }}>
                    Hello
                </Typography>
                <Typography variant="h6" color="text.secondary" fontWeight="500">
                    Traffic systems are running smoothly today.
                </Typography>
            </Box>
            <Stack direction="row" spacing={2}>
                 <Button 
                    variant="outlined" 
                    startIcon={<ElectricBoltIcon />} 
                    sx={{ 
                        borderRadius: 50, 
                        borderColor: 'rgba(0,0,0,0.1)',
                        color: 'text.primary',
                        fontWeight: 'bold',
                        px: 3
                    }}
                 >
                    Quick Report
                 </Button>
                <IconButton sx={{ bgcolor: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', p: 1.5 }}>
                    <NotificationsIcon color="action" />
                </IconButton>
                <Avatar sx={{ bgcolor: '#00639b', width: 48, height: 48, boxShadow: '0 4px 12px rgba(0,99,155,0.3)' }}>S</Avatar>
            </Stack>
        </Box>

        {/* --- HERO SECTION (The "Cool" Part) --- */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} md={8}>
                <Card sx={{ 
                    height: 320, 
                    borderRadius: 8, // Super rounded (Android 16)
                    background: 'linear-gradient(135deg, #00639b 0%, #004a75 100%)', // Deep Blue Gradient
                    color: 'white',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    p: 4
                }}>
                    {/* Decorative Circle Background */}
                    <Box sx={{ 
                        position: 'absolute', top: -100, right: -100, width: 400, height: 400, 
                        borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.05)' 
                    }} />

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', zIndex: 1 }}>
                        <Chip 
                            label="SYSTEM ONLINE" 
                            icon={<Box className="live-dot" sx={{ bgcolor: '#4caf50' }} />}
                            sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: 'white', fontWeight: 'bold', backdropFilter: 'blur(10px)', pl: 1 }} 
                        />
                        <Typography variant="h2" sx={{ opacity: 0.2, fontWeight: 900 }}>AI-OPT</Typography>
                    </Box>

                    <Box sx={{ zIndex: 1, maxWidth: '600px' }}>
                        <Typography variant="h3" fontWeight="600" sx={{ mb: 1 }}>
                            Traffic Flow is <span style={{ color: '#a6ffcb' }}>Optimal</span>
                        </Typography>
                        <Typography variant="body1" sx={{ opacity: 0.8, mb: 3, fontSize: '1.1rem' }}>
                            AI optimization has reduced congestion by 18% in the last hour compared to historical averages.
                        </Typography>
                        <Button 
                            variant="contained" 
                            size="large" 
                            endIcon={<ArrowForwardIcon />}
                            sx={{ 
                                bgcolor: '#c2e7ff', 
                                color: '#001d32', 
                                fontWeight: 'bold', 
                                borderRadius: 50,
                                px: 4, 
                                py: 1.5,
                                '&:hover': { bgcolor: '#ffffff' } 
                            }}
                        >
                            View Live Map
                        </Button>
                    </Box>
                </Card>
            </Grid>

            {/* Right Side Stats Column */}
            <Grid item xs={12} md={4}>
                <Stack spacing={3} sx={{ height: '100%' }}>
                    {/* Stat Card 1 */}
                    <Card sx={{ flex: 1, bgcolor: '#d3e4ff', borderRadius: 6, p: 2 }}>
                        <CardContent>
                             <Box display="flex" justifyContent="space-between" alignItems="center">
                                <Box p={1.5} bgcolor="#fff" borderRadius="50%"><DirectionsCarIcon sx={{ color: '#00639b' }} /></Box>
                                <Chip label="+12%" size="small" sx={{ bgcolor: '#ffffff', fontWeight: 'bold', color: 'green' }} />
                             </Box>
                             <Typography variant="h3" fontWeight="600" sx={{ mt: 2, color: '#001d32' }}>14,205</Typography>
                             <Typography variant="body2" fontWeight="500" sx={{ opacity: 0.7 }}>Vehicles Detected</Typography>
                        </CardContent>
                    </Card>
                    
                    {/* Stat Card 2 */}
                    <Card sx={{ flex: 1, bgcolor: '#ffdad6', borderRadius: 6, p: 2 }}>
                         <CardContent>
                             <Box display="flex" justifyContent="space-between" alignItems="center">
                                <Box p={1.5} bgcolor="#fff" borderRadius="50%"><SpeedIcon sx={{ color: '#93000a' }} /></Box>
                                <Chip label="-5%" size="small" sx={{ bgcolor: '#ffffff', fontWeight: 'bold', color: 'red' }} />
                             </Box>
                             <Typography variant="h3" fontWeight="600" sx={{ mt: 2, color: '#410002' }}>45 km/h</Typography>
                             <Typography variant="body2" fontWeight="500" sx={{ opacity: 0.7 }}>Average Speed</Typography>
                        </CardContent>
                    </Card>
                </Stack>
            </Grid>
        </Grid>

        {/* --- SECONDARY BENTO GRID --- */}
        <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>Live Insights</Typography>
        
        <Grid container spacing={3}>
            {/* Wide Card: Recent Alerts */}
            <Grid item xs={12} md={6}>
                 <Card sx={{ height: '100%', borderRadius: 6, boxShadow: 'none', border: '1px solid #e0e0e0' }}>
                    <CardContent>
                        <Typography variant="h6" fontWeight="bold" gutterBottom>Active Alerts</Typography>
                        <Stack spacing={2} mt={2}>
                            {[1, 2].map((item) => (
                                <Box key={item} sx={{ display: 'flex', gap: 2, p: 2, bgcolor: '#f5f5f5', borderRadius: 4 }}>
                                    <Box sx={{ width: 8, borderRadius: 4, bgcolor: item === 1 ? 'orange' : 'red' }} />
                                    <Box>
                                        <Typography variant="subtitle1" fontWeight="bold">Heavy Congestion at Sector 62</Typography>
                                        <Typography variant="body2" color="text.secondary">Estimated delay: 15 mins • 2 mins ago</Typography>
                                    </Box>
                                </Box>
                            ))}
                        </Stack>
                    </CardContent>
                 </Card>
            </Grid>

            {/* Square Card: Sensor Health */}
            <Grid item xs={12} md={3}>
                <Card sx={{ height: '100%', borderRadius: 6, bgcolor: '#e7f8ed', color: '#005221' }}>
                    <CardContent sx={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
                         <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                             {/* CSS Loader Ring could go here */}
                             <Typography variant="h2" fontWeight="800">98%</Typography>
                         </Box>
                         <Typography variant="subtitle1" fontWeight="bold" sx={{ mt: 1 }}>Sensor Health</Typography>
                         <Typography variant="body2" sx={{ opacity: 0.8 }}>All systems operational</Typography>
                    </CardContent>
                </Card>
            </Grid>

            {/* Square Card: Weather/Condition */}
            <Grid item xs={12} md={3}>
                <Card sx={{ height: '100%', borderRadius: 6, bgcolor: '#1a1c1e', color: 'white' }}>
                    <CardContent sx={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                         <Box display="flex" justifyContent="space-between">
                            <Typography variant="subtitle2" sx={{ opacity: 0.7 }}>Weather</Typography>
                            <Box sx={{ width: 10, height: 10, bgcolor: 'yellow', borderRadius: '50%', boxShadow: '0 0 10px yellow' }} />
                         </Box>
                         <Box>
                            <Typography variant="h3" fontWeight="600">24°C</Typography>
                            <Typography variant="body1">Clear Sky</Typography>
                            <Typography variant="caption" sx={{ opacity: 0.6 }}>Visibility: 100%</Typography>
                         </Box>
                    </CardContent>
                </Card>
            </Grid>
        </Grid>

      </Box>
    </Box>
  );
};

export default Home;