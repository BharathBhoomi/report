# Survey Report Dashboard 📊

A comprehensive React-based survey analytics dashboard with interactive charts, emoji sentiment analysis, and PDF export capabilities.

![Survey Dashboard](https://img.shields.io/badge/React-18.x-blue) ![Material-UI](https://img.shields.io/badge/Material--UI-5.x-blue) ![Recharts](https://img.shields.io/badge/Recharts-2.x-green)

## ✨ Features

### 📈 **Interactive Charts & Analytics**
- **Customer Sentiment Analysis**: Emoji-based scatter plot with real-time feedback distribution
- **NPS Tracking**: Net Promoter Score visualization over time
- **Satisfaction Metrics**: Multi-dimensional satisfaction scoring with visual indicators
- **Feedback Volume**: Trend analysis of customer feedback patterns
- **Rating Scale Visualization**: Enhanced visibility with improved typography and spacing

### 🎨 **Modern UI/UX**
- **Material Design**: Clean, modern interface using Material-UI components
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Interactive Elements**: Hover effects, tooltips, and smooth animations
- **Color-Coded Insights**: Intuitive color schemes for different sentiment levels
- **Live Data Indicators**: Real-time status indicators for dynamic content

### 📄 **Export Capabilities**
- **PDF Export**: High-quality PDF generation with proper formatting
- **Multi-page Support**: Handles large reports across multiple pages
- **Print Optimization**: Enhanced print styles for better readability

### 🔧 **Technical Features**
- **Component-based Architecture**: Modular and reusable React components
- **JSON Data Integration**: Easy data source configuration
- **Error Handling**: Robust error handling and validation
- **Performance Optimized**: Efficient rendering and data processing

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd report

# Install dependencies
npm install

# Start development server
npm start
```

The application will be available at `http://localhost:3000`

## 📦 Dependencies

### Core Dependencies
```json
{
  "@mui/material": "^5.x",
  "@emotion/react": "^11.x",
  "@emotion/styled": "^11.x",
  "@mui/icons-material": "^5.x",
  "recharts": "^2.x",
  "react-to-print": "^2.x",
  "react": "^18.x",
  "react-dom": "^18.x"
}
```

## 🔧 Integration Guide

### Integrating into Existing React App

#### Step 1: Copy Required Files
```bash
# Copy component files
cp src/SurveyReport.jsx /path/to/your-app/src/components/
cp src/SurveyReport.css /path/to/your-app/src/components/
cp -r src/data/ /path/to/your-app/src/
```

#### Step 2: Install Dependencies
```bash
npm install @mui/material @emotion/react @emotion/styled @mui/icons-material recharts react-to-print
```

#### Step 3: Import and Use
```jsx
import React from 'react';
import SurveyReport from './components/SurveyReport';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SurveyReport />
    </ThemeProvider>
  );
}
```

## 📊 Data Structure

The component expects data in the following JSON format:

```json
{
  "chartData": {
    "scatterPlotData": [
      { "x": 1, "y": 85, "z": 10 },
      { "x": 2, "y": 72, "z": 15 }
    ],
    "npsOverTime": [
      { "month": "Jan", "nps": 45 },
      { "month": "Feb", "nps": 52 }
    ],
    "feedbackVolumeData": [
      { "month": "Jan", "volume": 14 },
      { "month": "Feb", "volume": 12 }
    ]
  },
  "emojiLegend": {
    "nps": {
      "ranges": [
        { "range": "71-100", "emoji": "😊", "label": "Promoter" },
        { "range": "51-70", "emoji": "😐", "label": "Neutral" },
        { "range": "31-50", "emoji": "😞", "label": "Detractor" },
        { "range": "0-30", "emoji": "😠", "label": "Detractor" }
      ]
    }
  }
}
```

## 🎨 Customization

### Theme Customization
```jsx
const customTheme = createTheme({
  palette: {
    primary: { main: '#your-color' },
    secondary: { main: '#your-secondary-color' },
  },
  typography: {
    fontFamily: 'Your-Font-Family',
  },
});
```

### Component Props
```jsx
<SurveyReport 
  data={customData}           // Custom data source
  theme={customTheme}         // Custom theme
  showPrintButton={true}      // Enable/disable PDF export
  title="Custom Dashboard"    // Custom title
/>
```

## 📱 Responsive Design

The dashboard is fully responsive and adapts to different screen sizes:
- **Desktop**: Full-width layout with side-by-side charts
- **Tablet**: Stacked layout with optimized spacing
- **Mobile**: Single-column layout with touch-friendly interactions

## 🖨️ PDF Export

The PDF export feature includes:
- **Multi-page Support**: Automatically handles content across multiple pages
- **Print Optimization**: Enhanced styles for better print quality
- **Custom Formatting**: Proper margins, fonts, and spacing for printed output
- **Error Handling**: Robust error handling for export failures

### Usage
```jsx
// PDF export is automatically available via the print button
// Or programmatically:
const handleExport = () => {
  // Trigger PDF export
  printRef.current();
};
```

## 🔍 Troubleshooting

### Common Issues

1. **Missing Dependencies**
   ```bash
   npm install --save @mui/material @emotion/react @emotion/styled
   ```

2. **Import Path Issues**
   - Ensure data file path is correct: `import surveyData from './data/surveyData.json'`
   - Update CSS import path if needed

3. **Theme Conflicts**
   - Wrap component in `ThemeProvider`
   - Use CSS modules for style isolation

4. **PDF Export Issues**
   - Check browser compatibility
   - Ensure all content is properly rendered before export

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Material-UI** for the beautiful component library
- **Recharts** for powerful and flexible charting capabilities
- **React-to-Print** for seamless PDF export functionality

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the integration guide

---

**Built with ❤️ using React, Material-UI, and Recharts**
