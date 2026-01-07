import { useState, useEffect } from 'react';
import { Box, Card, Typography, Chip, Stack } from '@mui/material';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import L from 'leaflet';

// ✅ WEBSOCKET IMPORTS
import SockJS from 'sockjs-client';
import Stomp from 'stompjs';

// --- ICONS ---
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// 🚑 AMBULANCE ICON
const ambulanceIcon = L.icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/2632/2632596.png',
    iconSize: [35, 35],
    iconAnchor: [17, 17]
});

// 🛣️ CITY SEGMENTS (Each piece connects two stations)
// We split the long line into 4 parts so we can color them differently.
const ROAD_SEGMENTS = [
    {
        id: "leg-1",
        targetIntersectionId: 1, // Traffic checks Connaught Place (ID 1)
        path: [
            [28.6505, 77.1900], // Karol Bagh
            [28.6465, 77.1945],
            [28.6422, 77.1990],
            [28.6390, 77.2050],
            [28.6366, 77.2111],
            [28.6315, 77.2160],
            [28.6304, 77.2177]  // -> Connaught Place
        ]
    },
    {
        id: "leg-2",
        targetIntersectionId: 2, // Traffic checks India Gate (ID 2)
        path: [
            [28.6304, 77.2177], // Connaught Place
            [28.6280, 77.2200],
            [28.6225, 77.2245],
            [28.6160, 77.2280],
            [28.6129, 77.2295]  // -> India Gate
        ]
    },
    {
        id: "leg-3",
        targetIntersectionId: 5, // Traffic checks Lajpat Nagar (ID 5)
        path: [
            [28.6129, 77.2295], // India Gate
            [28.6050, 77.2350],
            [28.5950, 77.2400],
            [28.5800, 77.2420],
            [28.5677, 77.2433]  // -> Lajpat Nagar
        ]
    },
    {
        id: "leg-4",
        targetIntersectionId: 4, // Traffic checks Nehru Place (ID 4)
        path: [
            [28.5677, 77.2433], // Lajpat Nagar
            [28.5580, 77.2480],
            [28.5520, 77.2500],
            [28.5494, 77.2520]  // -> Nehru Place
        ]
    }
];

// Helper to mash them all together for the Ambulance animation
const FULL_ROUTE_FLAT = ROAD_SEGMENTS.flatMap(seg => seg.path);

const MapPage = () => {
  const [signals, setSignals] = useState([]);
  
  // 🚑 Moving Car State (Uses the Flattened Route)
  const [carPos, setCarPos] = useState(FULL_ROUTE_FLAT[0]);
  
  // 1. Initial Data Fetch (Get the base map ready)
  useEffect(() => {
      const fetchInitialData = async () => {
          try {
              const response = await api.get('/traffic/live-map');
              setSignals(response.data);
          } catch (error) {
              console.error("Error fetching initial map data:", error);
          }
      };
      fetchInitialData();
  }, []);

 // 2. ✅ WEBSOCKET CONNECTION (BULLETPROOF VERSION)
  useEffect(() => {
      const socket = new SockJS('http://localhost:8080/ws');
      const stompClient = Stomp.over(socket);

      stompClient.debug = null; 

      stompClient.connect({}, () => {
          console.log("🟢 Connected to Live Traffic Feed");

          stompClient.subscribe('/topic/traffic-updates', (message) => {
              // 1. Parse the incoming message
              const update = JSON.parse(message.body);
              console.log("🔥 WebSocket Received:", update);

              // 2. Find the ID (Handles 'intersectionId' vs 'id')
              const updateId = update.intersectionId || update.id;

              if (!updateId) {
                  console.warn("⚠️ Update received with NO ID:", update);
                  return;
              }

              // 3. Update State (With Type Safety)
              setSignals(prevSignals => {
                  return prevSignals.map(signal => {
                      // 🔒 FORCE BOTH TO STRINGS to ensure "3" equals 3
                      if (String(signal.id) === String(updateId)) {
                          console.log(`✅ Updating Station ${signal.name} -> Cars: ${update.vehicleCount}`);
                          return { ...signal, ...update };
                      }
                      return signal;
                  });
              });
          });
      }, (error) => {
          console.log("⚠️ Connection lost, retrying...");
      });

      return () => {
          if (stompClient && stompClient.connected) {
              stompClient.disconnect();
          }
      };
  }, []);

  // 3. 🚑 Animation Loop
  useEffect(() => {
      let index = 0;
      const moveCar = setInterval(() => {
          index = (index + 1) % FULL_ROUTE_FLAT.length;
          setCarPos(FULL_ROUTE_FLAT[index]);
      }, 500); // Speed of ambulance
      return () => clearInterval(moveCar);
  }, []);

  return (
    <Box sx={{ display: 'flex', height: '100vh', bgcolor: '#f8f9ff' }}>
      <Sidebar />
      
      <Box component="main" sx={{ flexGrow: 1, position: 'relative' }}>
        <MapContainer 
            center={[28.6139, 77.2090]} 
            zoom={13} 
            style={{ height: '100%', width: '100%', zIndex: 0 }}
            zoomControl={false}
        >
            <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* LIVE COLORED ROAD SEGMENTS */}
            {ROAD_SEGMENTS.map(segment => {
                // Find traffic data for this specific road segment
                const signalData = signals.find(s => s.id === segment.targetIntersectionId);
                const isHeavyTraffic = signalData ? signalData.vehicleCount > 80 : false;

                return (
                    <Polyline 
                        key={segment.id}
                        positions={segment.path} 
                        pathOptions={{ 
                            color: isHeavyTraffic ? '#d32f2f' : '#2e7d32', // Red vs Green per segment
                            weight: 8, 
                            opacity: 0.8,
                        }} 
                    />
                );
            })}

            {/* INTERSECTIONS */}
            {signals.map(signal => (
                <Marker key={signal.id} position={[signal.lat, signal.lng]}>
                    <Popup>
                        <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 1 }}>
                            {signal.name}
                        </Typography>

                        <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                            <Chip 
                                size="small" 
                                label={`${signal.vehicleCount} Cars`} 
                                color={signal.vehicleCount > 80 ? "error" : "primary"} 
                            />
                            <Chip 
                                size="small" 
                                label={`${signal.speed || 0} km/h`} 
                                variant="outlined" 
                            />
                        </Stack>

                        {/* AI Section */}
                        {signal.aiDecision ? (
                            <Box sx={{ 
                                bgcolor: signal.priority === 'High' ? '#ffebee' : '#e8f5e9',
                                p: 1.5, borderRadius: 2, border: '1px dashed',
                                borderColor: signal.priority === 'High' ? '#ef5350' : '#66bb6a'
                            }}>
                                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                                    <Typography variant="caption" fontWeight="bold" color="textSecondary">
                                        🤖 AI RECOMMENDATION
                                    </Typography>
                                    {signal.priority === 'High' && (
                                        <Chip label="URGENT" size="small" color="error" sx={{ height: 20, fontSize: '0.6rem' }} />
                                    )}
                                </Stack>
                                <Typography variant="body2" fontWeight="bold">
                                    {signal.aiDecision}
                                </Typography>
                                <Typography variant="caption" display="block" sx={{ mt: 0.5 }}>
                                    Adjust Timer to: <strong>{signal.aiDuration} seconds</strong>
                                </Typography>
                            </Box>
                        ) : (
                            <Typography variant="caption">Waiting for AI...</Typography>
                        )}
                    </Popup>
                </Marker>
            ))}

            {/* MOVING AMBULANCE */}
            <Marker position={carPos} icon={ambulanceIcon}>
                <Popup>Priority Ambulance (Live Tracking)</Popup>
            </Marker>

        </MapContainer>

        <Card sx={{ position: 'absolute', top: 20, left: 20, zIndex: 1000, borderRadius: 50, px: 3, py: 1 }}>
             <Typography variant="subtitle1" fontWeight="bold">🚀 Live Traffic Grid (WebSocket)</Typography>
        </Card>

      </Box>
    </Box>
  );
};

export default MapPage;