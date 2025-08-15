# XScript Spectrum Dashboard

A modern, real-time dashboard for XScript test automation using Adobe Spectrum design system.

## 🚀 Features

### 📊 **Complete Test Analytics**
- **All Suites & Tests Overview** - Comprehensive test execution visualization
- **Memory Analysis** - Real-time memory usage tracking and leak detection
- **Performance Monitoring** - CPU, battery, and network performance metrics
- **Test Queue Management** - Real-time test queue monitoring and control
- **Fragment Analysis** - Detailed test fragment performance and usage
- **Cross-Device Testing** - iOS/Android device matrix with version filtering
- **Environment Management** - Production, staging, and development environment tracking

### 🎨 **Modern UI/UX**
- **Adobe Spectrum Design** - Consistent with Adobe's design language
- **Real-time Updates** - WebSocket integration for live data streaming
- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **Dark/Light Themes** - Automatic theme switching with user preference
- **Accessibility** - WCAG 2.1 AA compliant interface
- **Advanced Filtering** - Multi-dimensional data filtering and search

### 📈 **Enhanced Analytics**
- **Interactive Charts** - Zoomable, filterable performance graphs
- **Trend Analysis** - Historical performance trend visualization
- **Regression Detection** - Automatic performance regression alerts
- **Comparison Views** - Side-by-side test run comparisons
- **Export Capabilities** - PDF, CSV, and JSON data export

### 🔧 **Developer Tools**
- **API Explorer** - Interactive API documentation and testing
- **Query Builder** - Visual database query construction
- **Real-time Logs** - Live test execution logs and debugging
- **Alert Management** - Configurable alerts for test failures and performance issues

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────┐
│                Frontend (React + Spectrum)     │
│  ├── Dashboard Components                      │
│  ├── Chart Visualizations                      │
│  ├── Real-time Data Streams                    │
│  └── Responsive Layout System                  │
├─────────────────────────────────────────────────┤
│             Backend (Node.js + Express)        │
│  ├── REST API Endpoints                        │
│  ├── WebSocket Server                          │
│  ├── Database Layer (MySQL)                    │
│  └── Real-time Data Processing                 │
├─────────────────────────────────────────────────┤
│                  Data Layer                    │
│  ├── XScript Test Results Database             │
│  ├── Performance Metrics Storage               │
│  ├── Real-time Stream Processing               │
│  └── Historical Data Archives                  │
└─────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- MySQL database with XScript test data
- Modern web browser with ES2020 support

### Installation
```bash
cd xscript-tests/projects/spectrum_dashboard
npm install
```

### Environment Configuration
Create `.env` file:
```env
# Database Configuration
XS_AUTO_DB=your_database_host
XS_AUTO_DB_USER=database_username
XS_AUTO_DB_PASS=database_password
XS_AUTO_DB_NAME=EXCESSAUTO
XS_AUTO_DB_PORT=3324

# Server Configuration
PORT=3000
NODE_ENV=development

# Security
JWT_SECRET=your_jwt_secret_here
CORS_ORIGIN=http://localhost:5173

# Logging
LOG_LEVEL=info
LOG_FILE=logs/xscript-dashboard.log
```

### Development
```bash
# Start development servers (backend + frontend)
npm run dev

# Backend only
npm run server:dev

# Frontend only  
npm run client:dev
```

### Production
```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📱 Usage

### Dashboard Access
- **Development**: http://localhost:5173
- **Production**: http://localhost:3000

### Navigation
- **Home** - Overview dashboard with key metrics
- **Suites** - All test suites with step and memory graphs
- **Tests** - Individual test analysis and comparison
- **Memory** - Memory usage analysis and leak detection
- **Performance** - CPU, battery, and network performance
- **Queue** - Test queue management and monitoring
- **Fragments** - Test fragment analysis and optimization
- **Settings** - Dashboard configuration and preferences

### Filtering Options
- **Time Range** - Custom date/time range selection
- **Platforms** - iOS, Android, Web filtering
- **OS Versions** - Specific OS version filtering  
- **Environments** - Production, staging, development
- **Test Status** - Pass, fail, pending, running
- **Device Types** - Phone, tablet, desktop filtering

## 🎨 Design System

### Adobe Spectrum Integration
- **Color Palette** - Adobe Spectrum color tokens
- **Typography** - Adobe Clean font family
- **Components** - Native Spectrum React components
- **Icons** - Spectrum workflow and illustration icons
- **Spacing** - Consistent Spectrum spacing scale
- **Responsive** - Spectrum grid and breakpoint system

### Custom Components
- **XScriptChart** - Custom chart component for test data
- **TestStatusIndicator** - Real-time test status display
- **MemoryGraph** - Interactive memory usage visualization
- **DeviceMatrix** - Cross-device test result matrix
- **AlertPanel** - Configurable alert and notification system

## 🔌 API Reference

### REST Endpoints
- `GET /api/suites` - Get all test suites
- `GET /api/suites/:id` - Get specific test suite
- `GET /api/tests` - Get all tests with filtering
- `GET /api/tests/:id` - Get specific test details
- `GET /api/memory` - Get memory usage data
- `GET /api/performance` - Get performance metrics
- `GET /api/queue` - Get test queue status
- `GET /api/fragments` - Get fragment analysis data

### WebSocket Events
- `test:started` - Test execution started
- `test:completed` - Test execution completed
- `test:failed` - Test execution failed
- `memory:update` - Real-time memory usage update
- `queue:update` - Test queue status update
- `alert:new` - New alert notification

### Query Parameters
- `startDate` / `endDate` - Date range filtering
- `platform` - Platform filtering (ios, android, web)
- `environment` - Environment filtering (prod, stage, dev)
- `status` - Status filtering (pass, fail, pending)
- `limit` / `offset` - Pagination parameters

## 🔧 Configuration

### Dashboard Settings
- **Auto-refresh** - Configurable refresh intervals
- **Theme** - Light/dark theme selection
- **Timezone** - Local timezone configuration
- **Alerts** - Alert threshold configuration
- **Export** - Default export format settings

### Performance Settings
- **Data Retention** - Historical data retention policy
- **Cache Settings** - API response cache configuration
- **Real-time Updates** - WebSocket update frequency
- **Chart Settings** - Default chart configurations

## 🚨 Troubleshooting

### Common Issues
1. **Database Connection** - Check environment variables and network connectivity
2. **Port Conflicts** - Ensure ports 3000 and 5173 are available
3. **Memory Issues** - Monitor Node.js memory usage for large datasets
4. **Browser Compatibility** - Use modern browsers with ES2020 support

### Logging
- **Server Logs** - Check `logs/xscript-dashboard.log`
- **Browser Console** - Check for JavaScript errors
- **Network Tab** - Monitor API request/response cycles

## 🔮 Future Enhancements

### Planned Features
- **Machine Learning** - Predictive test failure analysis
- **Advanced Analytics** - Statistical trend analysis
- **Mobile App** - React Native mobile application
- **Slack Integration** - Real-time Slack notifications
- **Custom Dashboards** - User-configurable dashboard layouts
- **A/B Testing** - Compare test strategies and configurations

### Performance Improvements
- **Data Virtualization** - Handle massive datasets efficiently
- **Progressive Loading** - Intelligent data loading strategies
- **Edge Caching** - CDN integration for global performance
- **Compression** - Advanced data compression techniques

## 📚 Documentation

- **Component Library** - Storybook component documentation
- **API Documentation** - OpenAPI/Swagger documentation
- **User Guide** - Comprehensive user documentation
- **Developer Guide** - Technical implementation guide

## 🤝 Contributing

1. **Fork** the repository
2. **Create** feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** changes (`git commit -m 'Add amazing feature'`)
4. **Push** to branch (`git push origin feature/amazing-feature`)
5. **Open** Pull Request

## 📄 License

Copyright Adobe Inc. All rights reserved.

---

Built with ❤️ by the Express Mobile Foundation Team using Adobe Spectrum Design System 