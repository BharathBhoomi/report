import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, ScatterChart, Scatter, Cell, PieChart, Pie } from 'recharts';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Paper,
  Grid,
  Card,
  CardContent,
  Box,
  Chip,
  Avatar,
  CircularProgress
} from '@mui/material';
import {
  Assessment as AssessmentIcon,
  TrendingUp as TrendingUpIcon,
  Public as PublicIcon,
  Timeline as TimelineIcon
} from '@mui/icons-material';
import './SurveyReport.css';

const SurveyReport = () => {
  // Mock data for feedback volume over time
  const feedbackVolumeData = [
    { month: 'Jan', volume: 14 },
    { month: 'Feb', volume: 12 },
    { month: 'Mar', volume: 11 },
    { month: 'Apr', volume: 9 },
    { month: 'May', volume: 8 },
    { month: 'Jun', volume: 6 }
  ];

  // Mock data for Recent Responses scatter plot
  const recentResponsesData = [
    { x: 4, y: 10, type: 'promoter', value: 10 },
    { x: 5, y: 9, type: 'promoter', value: 9 },
    { x: 6, y: 8, type: 'promoter', value: 8 },
    { x: 7, y: 7, type: 'neutral', value: 7 },
    { x: 8, y: 6, type: 'neutral', value: 6 },
    { x: 9, y: 5, type: 'detractor', value: 5 },
    { x: 10, y: 4, type: 'detractor', value: 4 },
    { x: 11, y: 3, type: 'detractor', value: 3 },
    { x: 12, y: 2, type: 'detractor', value: 2 },
    { x: 13, y: 1, type: 'detractor', value: 1 },
    { x: 14, y: 0, type: 'detractor', value: 0 }
  ];

  // Mock data for NPS over time with stacked bars
  const npsOverTimeData = [
    { month: 'Jan', promoter: 70, passive: 20, detractor: 10 },
    { month: 'Feb', promoter: 75, passive: 15, detractor: 10 },
    { month: 'Mar', promoter: 72, passive: 18, detractor: 10 },
    { month: 'Apr', promoter: 78, passive: 12, detractor: 10 },
    { month: 'May', promoter: 80, passive: 10, detractor: 10 },
    { month: 'Jun', promoter: 76, passive: 14, detractor: 10 },
    { month: 'Jul', promoter: 74, passive: 16, detractor: 10 }
  ];

  // Mock data for Ease of Use over time
  const easeOfUseData = [
    { month: 'Jan', promoter: 85, passive: 10, detractor: 5 },
    { month: 'Feb', promoter: 87, passive: 8, detractor: 5 },
    { month: 'Mar', promoter: 86, passive: 9, detractor: 5 },
    { month: 'Apr', promoter: 88, passive: 7, detractor: 5 },
    { month: 'May', promoter: 90, passive: 5, detractor: 5 },
    { month: 'Jun', promoter: 89, passive: 6, detractor: 5 },
    { month: 'Jul', promoter: 87, passive: 8, detractor: 5 }
  ];

  // Mock data for Digital Satisfaction over time
  const digitalSatisfactionData = [
    { month: 'Jan', satisfaction: 0 },
    { month: 'Feb', satisfaction: 0 },
    { month: 'Mar', satisfaction: 0 },
    { month: 'Apr', satisfaction: 0 },
    { month: 'May', satisfaction: 0 },
    { month: 'Jun', satisfaction: 0 },
    { month: 'Jul', satisfaction: 0 }
  ];

  // Mock data for journey metrics over time
  const journeyMetricsData = [
    { month: 'Jan', trackShipment: 53.1, getDelivered: 60.9 },
    { month: 'Feb', trackShipment: 53.1, getDelivered: 70.1 },
    { month: 'Mar', trackShipment: 53.2, getDelivered: 72.1 },
    { month: 'Apr', trackShipment: 53.2, getDelivered: 74.1 },
    { month: 'May', trackShipment: 53.2, getDelivered: 80.1 },
    { month: 'Jun', trackShipment: 53.2, getDelivered: 70.1 }
  ];

  // Mock data for regional metrics
  const regionalData = [
    { region: 'EUROPE', records: 46247, nps: 69.7, easeOfUse: 8.9, digitalSat: '—' },
    { region: 'ASIA PACIFIC (EXCL. CHINA)', records: 17716, nps: 76.8, easeOfUse: 9.2, digitalSat: '—' },
    { region: 'AMERICAS', records: 5543, nps: 50.5, easeOfUse: 8.3, digitalSat: '—' },
    { region: 'MIDDLE EAST AND NORTH AFRICA', records: 4029, nps: 85.0, easeOfUse: 9.4, digitalSat: '—' },
    { region: 'SUB-SAHARAN AFRICA', records: 2059, nps: 83.3, easeOfUse: 9.3, digitalSat: '—' },
    { region: 'CHINA, NORTH KOREA AND MONGOLIA', records: 367, nps: 57.9, easeOfUse: 8.5, digitalSat: '—' }
  ];

  // Mock data for country metrics
  const countryData = [
    { country: 'United Kingdom', records: 8481, nps: 69.2, easeOfUse: 8.9, digitalSat: '—' },
    { country: 'Italy', records: 5904, nps: 59.8, easeOfUse: 8.6, digitalSat: '—' },
    { country: 'Hong Kong', records: 3899, nps: 76.8, easeOfUse: 9.1, digitalSat: '—' },
    { country: 'Australia', records: 3526, nps: 82.0, easeOfUse: 9.3, digitalSat: '—' },
    { country: 'Greece', records: 3018, nps: 85.1, easeOfUse: 9.5, digitalSat: '—' },
    { country: 'Israel', records: 2696, nps: 83.8, easeOfUse: 9.4, digitalSat: '—' },
    { country: 'Norway', records: 2188, nps: 62.9, easeOfUse: 8.8, digitalSat: '—' },
    { country: 'Pakistan', records: 2182, nps: 85.8, easeOfUse: 9.5, digitalSat: '—' },
    { country: 'Canada', records: 2054, nps: 58.0, easeOfUse: 8.7, digitalSat: '—' },
    { country: 'Spain', records: 1973, nps: 64.0, easeOfUse: 8.8, digitalSat: '—' },
    { country: 'Bulgaria', records: 1932, nps: 69.2, easeOfUse: 9.0, digitalSat: '—' },
    { country: 'Germany', records: 1839, nps: 58.3, easeOfUse: 8.0, digitalSat: '—' },
    { country: 'Japan', records: 1719, nps: 44.0, easeOfUse: 8.3, digitalSat: '—' },
    { country: 'Portugal', records: 1718, nps: 77.3, easeOfUse: 9.2, digitalSat: '—' },
    { country: 'France', records: 1531, nps: 68.4, easeOfUse: 9.2, digitalSat: '—' },
    { country: 'South Africa', records: 1388, nps: 88.3, easeOfUse: 9.5, digitalSat: '—' },
    { country: 'Switzerland', records: 1364, nps: 68.0, easeOfUse: 8.8, digitalSat: '—' },
    { country: 'Austria', records: 1234, nps: 60.6, easeOfUse: 8.8, digitalSat: '—' },
    { country: 'United States', records: 1219, nps: 36.1, easeOfUse: 7.9, digitalSat: '—' },
    { country: 'Czech Republic', records: 1169, nps: 81.8, easeOfUse: 9.5, digitalSat: '—' }
  ];

  // Mock data for journey metrics
  const journeyData = [
    { journey: 'I get the shipment delivered/self collect', records: 75548, nps: 70.5, easeOfUse: 9.0, digitalSat: '—' },
    { journey: 'I track and trace my shipment', records: 413, nps: 56.7, easeOfUse: 8.3, digitalSat: '—' }
  ];

  // Mock data for topic by geography
  const topicGeographyData = [
    { topic: 'Grand Total', grandTotal: 70, americas: 51, asiaPacific: 77, chinaKoreaMongolia: 58, europe: 70, middleEastNorthAfrica: 85 },
    { topic: 'Brand', grandTotal: 74, americas: 62, asiaPacific: 82, chinaKoreaMongolia: 30, europe: 70, middleEastNorthAfrica: 89 },
    { topic: 'People', grandTotal: 71, americas: 42, asiaPacific: 74, chinaKoreaMongolia: 36, europe: 72, middleEastNorthAfrica: 87 },
    { topic: 'Digital User Experience', grandTotal: 62, americas: 33, asiaPacific: 74, chinaKoreaMongolia: 60, europe: 60, middleEastNorthAfrica: 85 },
    { topic: 'Delivery', grandTotal: 48, americas: 16, asiaPacific: 75, chinaKoreaMongolia: 41, europe: 40, middleEastNorthAfrica: 63 },
    { topic: 'Service Point', grandTotal: 31, americas: 29, asiaPacific: 46, chinaKoreaMongolia: 0, europe: 30, middleEastNorthAfrica: 0 }
  ];

  // Custom circular gauge component
  const CircularGauge = ({ value, maxValue, title, subtitle, color }) => {
    const percentage = (value / maxValue) * 100;
    return (
      <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', p: 2 }}>
        <Typography variant="h6" gutterBottom>{title}</Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>{subtitle}</Typography>
        <Box position="relative" display="inline-flex" mb={2}>
          <CircularProgress
            variant="determinate"
            value={percentage}
            size={120}
            thickness={8}
            sx={{ color: color }}
          />
          <Box
            top={0}
            left={0}
            bottom={0}
            right={0}
            position="absolute"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Typography variant="h4" component="div" color="text.secondary" fontWeight="bold">
              {value}
            </Typography>
          </Box>
        </Box>
        <Box textAlign="center">
          <Typography variant="body2" color="text.secondary">0</Typography>
          <Typography variant="body2" color="text.secondary" ml={8}>{maxValue}</Typography>
        </Box>
      </Card>
    );
  };

  // Color function for scatter plot
  const getScatterColor = (type) => {
    switch(type) {
      case 'promoter': return '#4CAF50';
      case 'neutral': return '#FFC107';
      case 'detractor': return '#F44336';
      default: return '#9E9E9E';
    }
  };

  return (
    <div className="survey-report">
      {/* Material-UI Header Section */}
      <AppBar position="static" sx={{ backgroundColor: '#1e3a5f', marginBottom: 3 }}>
        <Toolbar>
          <AssessmentIcon sx={{ mr: 2, fontSize: 32 }} />
          <Typography variant="h4" component="h1" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Customer Experience Dashboard
          </Typography>
          <Chip 
            label="Live Data" 
            color="success" 
            variant="outlined" 
            sx={{ color: 'white', borderColor: 'white' }}
          />
        </Toolbar>
      </AppBar>

      {/* Dashboard Overview Cards */}
      <Container maxWidth="xl" sx={{ mb: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography variant="h6" gutterBottom>
                      Total Feedback
                    </Typography>
                    <Typography variant="h4" fontWeight="bold">
                      75,961
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      Current Year
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 56, height: 56 }}>
                    <TrendingUpIcon fontSize="large" />
                  </Avatar>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography variant="h6" gutterBottom>
                      Average NPS
                    </Typography>
                    <Typography variant="h4" fontWeight="bold">
                      70.2
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      +5.2 vs last year
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 56, height: 56 }}>
                    <AssessmentIcon fontSize="large" />
                  </Avatar>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white' }}>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography variant="h6" gutterBottom>
                      Global Regions
                    </Typography>
                    <Typography variant="h4" fontWeight="bold">
                      6
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      Active Markets
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 56, height: 56 }}>
                    <PublicIcon fontSize="large" />
                  </Avatar>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', color: 'white' }}>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography variant="h6" gutterBottom>
                      Ease of Use
                    </Typography>
                    <Typography variant="h4" fontWeight="bold">
                      8.9
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      Out of 10
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 56, height: 56 }}>
                    <TimelineIcon fontSize="large" />
                  </Avatar>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Key Metrics Summary Section */}
      <Container maxWidth="xl" sx={{ mb: 4 }}>
        <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h5" gutterBottom sx={{ color: '#1e3a5f', fontWeight: 'bold', mb: 3 }}>
            1. Key Metrics Summary
          </Typography>
          
          {/* Recent Responses Scatter Plot */}
          <Box mb={4}>
            <Typography variant="h6" gutterBottom sx={{ color: '#2c5282' }}>
              1.0 Recent Responses
            </Typography>
            <Paper elevation={1} sx={{ p: 2, backgroundColor: '#f8f9fa' }}>
              <ResponsiveContainer width="100%" height={300}>
                <ScatterChart data={recentResponsesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="x" domain={[0, 15]} />
                  <YAxis dataKey="y" domain={[0, 12]} />
                  <Tooltip formatter={(value, name) => [value, 'Response Value']} />
                  <Scatter dataKey="value" fill="#8884d8">
                    {recentResponsesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={getScatterColor(entry.type)} />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            </Paper>
          </Box>

          {/* NPS over Time */}
          <Grid container spacing={3} mb={4}>
            <Grid item xs={12} md={8}>
              <Typography variant="h6" gutterBottom sx={{ color: '#2c5282' }}>
                1.1 NPS over Time
              </Typography>
              <Paper elevation={1} sx={{ p: 2, backgroundColor: '#f8f9fa' }}>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={npsOverTimeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Bar dataKey="detractor" stackId="a" fill="#F44336" name="Detractor (%)" />
                    <Bar dataKey="passive" stackId="a" fill="#FFC107" name="Passive (%)" />
                    <Bar dataKey="promoter" stackId="a" fill="#4CAF50" name="Promoter (%)" />
                  </BarChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <CircularGauge 
                value={70} 
                maxValue={100} 
                title="NPS" 
                subtitle="Current Year - Likelihood to Recommend" 
                color="#4CAF50"
              />
            </Grid>
          </Grid>

          {/* Ease of Use over Time */}
          <Grid container spacing={3} mb={4}>
            <Grid item xs={12} md={8}>
              <Typography variant="h6" gutterBottom sx={{ color: '#2c5282' }}>
                1.2 Ease of Use Over Time
              </Typography>
              <Paper elevation={1} sx={{ p: 2, backgroundColor: '#f8f9fa' }}>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={easeOfUseData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Bar dataKey="detractor" stackId="a" fill="#F44336" name="Detractor (%)" />
                    <Bar dataKey="passive" stackId="a" fill="#FFC107" name="Passive (%)" />
                    <Bar dataKey="promoter" stackId="a" fill="#4CAF50" name="Promoter (%)" />
                  </BarChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <CircularGauge 
                value={9.0} 
                maxValue={10} 
                title="Ease of Use" 
                subtitle="Current Year: Ease Of Use" 
                color="#FF9800"
              />
            </Grid>
          </Grid>

          {/* Digital Satisfaction over Time */}
          <Grid container spacing={3} mb={4}>
            <Grid item xs={12} md={8}>
              <Typography variant="h6" gutterBottom sx={{ color: '#2c5282' }}>
                1.3 Digital Satisfaction Over Time
              </Typography>
              <Paper elevation={1} sx={{ p: 2, backgroundColor: '#f8f9fa' }}>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={digitalSatisfactionData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[0, 10]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="satisfaction" stroke="#9C27B0" strokeWidth={3} dot={{ fill: '#9C27B0', strokeWidth: 2, r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1, fontStyle: 'italic' }}>
                  The Digital Satisfaction question is asked on one survey on MyDPD.*
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <CircularGauge 
                value={0} 
                maxValue={10} 
                title="Digital Satisfaction" 
                subtitle="Current Year: Digital Satisfaction" 
                color="#9C27B0"
              />
            </Grid>
          </Grid>
        </Paper>
      </Container>

      {/* Existing content wrapped in Container */}
      <Container maxWidth="xl">
        {/* Enhanced Feedback Volume Over Time */}
        <Paper elevation={3} sx={{ mb: 3 }}>
          <Box sx={{ backgroundColor: '#2c5282', color: 'white', p: 2 }}>
            <Typography variant="h6">1.4 Feedback Volume Over Time</Typography>
          </Box>
          <Grid container>
            <Grid item xs={12} md={8}>
              <Box p={3}>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={feedbackVolumeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#f8f9fa', border: '1px solid #dee2e6' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="volume" 
                      stroke="#2196F3" 
                      strokeWidth={3}
                      dot={{ fill: '#2196F3', strokeWidth: 2, r: 6 }}
                      activeDot={{ r: 8, fill: '#1976D2' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box p={3} display="flex" alignItems="center" justifyContent="center" height="100%">
                <Card sx={{ textAlign: 'center', p: 3, backgroundColor: '#f8f9fa' }}>
                  <Typography variant="h6" gutterBottom color="text.secondary">
                    Feedback Volume
                  </Typography>
                  <Typography variant="h3" fontWeight="bold" color="primary" gutterBottom>
                    75,961
                  </Typography>
                  <Typography variant="body1" color="text.secondary" gutterBottom>
                    Current Year
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Sample Size: 0
                  </Typography>
                </Card>
              </Box>
            </Grid>
          </Grid>
        </Paper>

        {/* Enhanced Journey Section */}
        <Paper elevation={3} sx={{ mb: 3 }}>
          <Box sx={{ backgroundColor: '#2c5282', color: 'white', p: 2 }}>
            <Typography variant="h6">2. Key Metrics by Journey</Typography>
          </Box>
          
          <Box p={3}>
            <Typography variant="h6" gutterBottom color="text.primary">
              2.1 Key Metrics by Journey
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Current Year | Benchmark: All Units
            </Typography>
            <table className="metrics-table">
              <thead>
                <tr>
                  <th>Journey Name</th>
                  <th># of records</th>
                  <th>NPS</th>
                  <th>Ease Of Use</th>
                  <th>Digital Satisfaction</th>
                </tr>
              </thead>
              <tbody>
                {journeyData.map((item, index) => (
                  <tr key={index}>
                    <td>{item.journey}</td>
                    <td>{item.records.toLocaleString()}</td>
                    <td>{item.nps}</td>
                    <td>{item.easeOfUse}</td>
                    <td>{item.digitalSat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Typography variant="body2" color="error" sx={{ mt: 2 }}>
              🔴 Low sample size &lt; 25
            </Typography>
          </Box>

          <Box p={3}>
            <Typography variant="h6" gutterBottom color="text.primary">
              2.2 Key metrics by Journey Over Time
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Time Period: Current Year | Reporting Date: Responsedate
            </Typography>
            <Paper elevation={1} sx={{ p: 2, backgroundColor: '#f8f9fa' }}>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={journeyMetricsData} barCategoryGap="20%">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc', borderRadius: '4px' }}
                  />
                  <Bar 
                    dataKey="trackShipment" 
                    fill="#FF7043" 
                    name="I track and trace my shipment"
                    radius={[2, 2, 0, 0]}
                  />
                  <Bar 
                    dataKey="getDelivered" 
                    fill="#66BB6A" 
                    name="I get the shipment delivered/self collect"
                    radius={[2, 2, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </Paper>
          </Box>
        </Paper>

        {/* Enhanced Geography Section */}
        <Paper elevation={3} sx={{ mb: 3 }}>
          <Box sx={{ backgroundColor: '#2c5282', color: 'white', p: 2 }}>
            <Typography variant="h6">3. Key Metrics by Geography</Typography>
          </Box>
          
          <Box p={3}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Typography variant="h6" gutterBottom color="text.primary">
                  3.1 Key Metrics by Region
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Current Year | Benchmark: All Units
                </Typography>
                <table className="metrics-table">
                  <thead>
                    <tr>
                      <th>Region</th>
                      <th># of records</th>
                      <th>NPS</th>
                      <th>Ease Of Use</th>
                      <th>Digital Satisfaction</th>
                    </tr>
                  </thead>
                  <tbody>
                    {regionalData.map((item, index) => (
                      <tr key={index}>
                        <td>{item.region}</td>
                        <td>{item.records.toLocaleString()}</td>
                        <td>{item.nps}</td>
                        <td>{item.easeOfUse}</td>
                        <td>{item.digitalSat}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <Typography variant="body2" color="error" sx={{ mt: 2 }}>
                  🔴 Low sample size &lt; 25
                </Typography>
              </Grid>

              <Grid item xs={12} md={6}>
                <Typography variant="h6" gutterBottom color="text.primary">
                  3.2 Key Metrics by Country
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Current Year | Benchmark: All Units
                </Typography>
                <table className="metrics-table">
                  <thead>
                    <tr>
                      <th>Complete Country Unit</th>
                      <th># of records</th>
                      <th>NPS</th>
                      <th>Ease Of Use</th>
                      <th>Digital Satisfaction</th>
                    </tr>
                  </thead>
                  <tbody>
                    {countryData.slice(0, 10).map((item, index) => (
                      <tr key={index}>
                        <td>{item.country}</td>
                        <td>{item.records.toLocaleString()}</td>
                        <td>{item.nps}</td>
                        <td>{item.easeOfUse}</td>
                        <td>{item.digitalSat}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Grid>
            </Grid>
          </Box>
        
          <Box p={3}>
            <Typography variant="h6" gutterBottom color="text.primary">
              3.4 Key Metrics by Topic by Geography
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Time Period: Current Year | Reporting Date: Responsedate | Question: Likelihood to Recommend
            </Typography>
            <table className="topic-table">
              <thead>
                <tr>
                  <th></th>
                  <th>Grand Total</th>
                  <th>AMERICAS</th>
                  <th>ASIA PACIFIC (EXCL. CHINA)</th>
                  <th>CHINA, NORTH KOREA AND MONGOLIA</th>
                  <th>EUROPE</th>
                  <th>MIDDLE EAST AND NORTH AFRICA</th>
                </tr>
              </thead>
              <tbody>
                {topicGeographyData.map((item, index) => (
                  <tr key={index}>
                    <td>{item.topic}</td>
                    <td>{item.grandTotal}</td>
                    <td>{item.americas}</td>
                    <td>{item.asiaPacific}</td>
                    <td>{item.chinaKoreaMongolia}</td>
                    <td>{item.europe}</td>
                    <td>{item.middleEastNorthAfrica}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Typography variant="body2" color="error" sx={{ mt: 2 }}>
              🔴 Low sample size &lt; 25
            </Typography>
          </Box>
        </Paper>
      </Container>
    </div>
  );
};

export default SurveyReport;