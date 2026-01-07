import { Box, Typography, Button, Container, Grid, Stack, Avatar, Divider } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ElectricBoltIcon from '@mui/icons-material/ElectricBoltRounded';
import ArrowForwardIcon from '@mui/icons-material/ArrowForwardRounded';
import CheckCircleIcon from '@mui/icons-material/CheckCircleRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8f9ff', overflowX: 'hidden' }}>
      
      {/* --- 1. FLOATING NAVBAR (Unchanged) --- */}
      <Box sx={{ 
          position: 'fixed', top: 20, left: 0, right: 0, zIndex: 100, 
          display: 'flex', justifyContent: 'center' 
      }}>
          <Box sx={{ 
              bgcolor: 'rgba(255,255,255,0.8)', 
              backdropFilter: 'blur(16px)', 
              borderRadius: 50, 
              px: 4, py: 1.5, 
              display: 'flex', alignItems: 'center', gap: 4,
              boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
              border: '1px solid rgba(255,255,255,0.3)'
          }}>
              <Typography variant="h6" fontWeight="bold" color="primary">TrafficOpt</Typography>
              <Stack direction="row" spacing={1} sx={{ display: { xs: 'none', md: 'flex' } }}>
                  <Button color="inherit" sx={{ color: 'text.secondary' }}>Features</Button>
                  <Button color="inherit" sx={{ color: 'text.secondary' }}>Impact</Button>
              </Stack>
              <Stack direction="row" spacing={1}>
                  <Button onClick={() => navigate('/login')} sx={{ color: 'text.primary' }}>Log In</Button>
                  <Button 
                    onClick={() => navigate('/signup')} 
                    variant="contained" 
                    disableElevation
                    sx={{ bgcolor: '#1a1c1e', color: 'white', px: 3, borderRadius: 50 }}
                  >
                    Sign Up
                  </Button>
              </Stack>
          </Box>
      </Box>

      {/* --- 2. HERO SECTION (Unchanged) --- */}
      <Container maxWidth="lg" sx={{ pt: 20, pb: 15, textAlign: 'center' }}>
          <Box 
            sx={{ 
                display: 'inline-flex', alignItems: 'center', gap: 1,
                bgcolor: '#e3ecf8', color: '#00639b', 
                px: 2, py: 0.5, borderRadius: 50, mb: 4 
            }}
          >
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#4caf50' }} />
              <Typography variant="subtitle2" fontWeight="bold">System Operational</Typography>
          </Box>
          
          <Typography variant="h1" fontWeight="900" sx={{ 
              fontSize: { xs: '3.5rem', md: '6rem' }, 
              lineHeight: 0.95, 
              letterSpacing: '-2px', 
              mb: 4,
              color: '#1a1c1e'
          }}>
              Stop waiting at <br /> 
              <span style={{ 
                  background: 'linear-gradient(90deg, #00639b 0%, #7fcfff 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
              }}>
                  red lights.
              </span>
          </Typography>

          <Typography variant="h5" color="text.secondary" sx={{ maxWidth: '700px', mx: 'auto', mb: 6, lineHeight: 1.6 }}>
              Our AI analyzes real-time traffic flow to dynamically adjust signal timings, 
              reducing urban congestion by up to 30%.
          </Typography>

          <Stack direction="row" spacing={2} justifyContent="center">
              <Button 
                variant="contained" 
                size="large" 
                onClick={() => navigate('/signup')}
                endIcon={<ArrowForwardIcon />}
                sx={{ 
                    fontSize: '1.1rem', px: 5, py: 2, borderRadius: 50, 
                    bgcolor: '#1a1c1e', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' 
                }}
              >
                  Start Optimizing
              </Button>
              <Button 
                startIcon={<PlayArrowRoundedIcon />}
                sx={{ fontSize: '1.1rem', px: 4, py: 2, borderRadius: 50, color: '#1a1c1e' }}
              >
                  Watch Demo
              </Button>
          </Stack>
      </Container>

      {/* --- 3. FULL WIDTH STATS STRIP (Dark Contrast) --- */}
      <Box sx={{ bgcolor: '#1a1c1e', color: 'white', py: 10 }}>
          <Container maxWidth="lg">
              <Grid container spacing={4} alignItems="center">
                  <Grid item xs={12} md={4} sx={{ borderRight: { md: '1px solid #333' } }}>
                      <Typography variant="h2" fontWeight="bold" color="#a6ffcb">30%</Typography>
                      <Typography variant="h6" sx={{ opacity: 0.7 }}>Reduction in commute times</Typography>
                  </Grid>
                  <Grid item xs={12} md={4} sx={{ borderRight: { md: '1px solid #333' } }}>
                      <Typography variant="h2" fontWeight="bold" color="#d3e4ff">150+</Typography>
                      <Typography variant="h6" sx={{ opacity: 0.7 }}>Intersections managed</Typography>
                  </Grid>
                  <Grid item xs={12} md={4}>
                      <Typography variant="h2" fontWeight="bold" color="#ffdad6">Zero</Typography>
                      <Typography variant="h6" sx={{ opacity: 0.7 }}>Manual intervention needed</Typography>
                  </Grid>
              </Grid>
          </Container>
      </Box>

      {/* --- 4. EDITORIAL SECTION (Text + Visual, No Boxes) --- */}
      <Container maxWidth="lg" sx={{ py: 15 }}>
          <Grid container spacing={8} alignItems="center">
              {/* Text Side */}
              <Grid item xs={12} md={6}>
                  <Typography variant="overline" fontWeight="bold" color="primary" sx={{ letterSpacing: 2 }}>
                      THE PROBLEM
                  </Typography>
                  <Typography variant="h3" fontWeight="800" sx={{ mt: 2, mb: 3 }}>
                      Static timers are <br/> stuck in the past.
                  </Typography>
                  <Typography variant="body1" fontSize="1.1rem" color="text.secondary" sx={{ mb: 4, lineHeight: 1.8 }}>
                      Traditional traffic lights operate on fixed loops. They don't know that it's raining, 
                      or that there's a cricket match nearby, or that an ambulance is stuck three cars back.
                  </Typography>
                  <Typography variant="body1" fontSize="1.1rem" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                      This results in billions of hours wasted annually idling at empty intersections while 
                      the other side has the green light.
                  </Typography>
              </Grid>

              {/* Visual Side (Floating Graphic) */}
              <Grid item xs={12} md={6}>
                  <Box sx={{ position: 'relative' }}>
                      {/* Abstract Background blob */}
                      <Box sx={{ 
                          position: 'absolute', top: -40, right: -40, width: 300, height: 300, 
                          borderRadius: '50%', bgcolor: '#e3ecf8', zIndex: 0 
                      }} />
                      
                      {/* Floating Image Placeholder */}
                      <Box sx={{ 
                          position: 'relative', zIndex: 1, 
                          height: 400, width: '100%', 
                          bgcolor: 'white', borderRadius: 8, 
                          boxShadow: '0 20px 80px rgba(0,0,0,0.1)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          overflow: 'hidden'
                      }}>
                          {/* You can replace this with a real <img> later */}
                          <Typography variant="h6" color="text.secondary">Traffic Visualizer UI</Typography>
                          
                          {/* Decorative Overlay UI elements to make it look 'Tech' */}
                          <Box sx={{ 
                              position: 'absolute', bottom: 30, left: 30, right: 30, 
                              height: 60, bgcolor: '#f8f9ff', borderRadius: 4 
                          }} />
                      </Box>
                  </Box>
              </Grid>
          </Grid>
      </Container>

      {/* --- 5. HOW IT WORKS (Minimal List) --- */}
      <Box sx={{ bgcolor: '#fff', py: 15 }}>
          <Container maxWidth="md">
              <Typography variant="h3" fontWeight="800" textAlign="center" mb={8}>
                  Intelligent Control
              </Typography>

              <Stack spacing={6}>
                  {[
                      { title: "Sensors Detect Flow", desc: "Our cameras and induction loops count vehicles in real-time." },
                      { title: "AI Analyzes Data", desc: "The central server processes density and predicts congestion patterns." },
                      { title: "Lights Adapt Instantly", desc: "Green lights are extended for heavy lanes automatically." }
                  ].map((item, index) => (
                      <Box key={index} sx={{ display: 'flex', gap: 4 }}>
                          <Box sx={{ 
                              minWidth: 60, height: 60, borderRadius: '50%', 
                              border: '2px solid #e0e0e0', 
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              typography: 'h5', fontWeight: 'bold', color: 'text.secondary'
                          }}>
                              {index + 1}
                          </Box>
                          <Box pt={1}>
                              <Typography variant="h5" fontWeight="bold" gutterBottom>{item.title}</Typography>
                              <Typography variant="body1" color="text.secondary" fontSize="1.1rem">
                                  {item.desc}
                              </Typography>
                          </Box>
                      </Box>
                  ))}
              </Stack>
          </Container>
      </Box>

      {/* --- 6. BIG CALL TO ACTION (Bottom Anchor) --- */}
      <Container maxWidth="lg" sx={{ py: 10, pb: 20 }}>
          <Box sx={{ 
              bgcolor: '#00639b', color: 'white', 
              borderRadius: 8, p: { xs: 4, md: 8 }, 
              textAlign: 'center',
              position: 'relative', overflow: 'hidden'
          }}>
               <Typography variant="h3" fontWeight="bold" mb={3}>Ready to unclog the city?</Typography>
               <Typography variant="h6" sx={{ opacity: 0.8, mb: 5, maxWidth: 600, mx: 'auto' }}>
                   Join the beta program today and get access to the live dashboard and map analytics.
               </Typography>
               <Button 
                    variant="contained" 
                    size="large"
                    onClick={() => navigate('/signup')}
                    sx={{ 
                        bgcolor: '#a6ffcb', color: '#00210e', 
                        fontWeight: 'bold', fontSize: '1.1rem', 
                        px: 6, py: 2, borderRadius: 50 
                    }}
                >
                    Create Account
                </Button>
          </Box>
      </Container>

    </Box>
  );
};

export default LandingPage;