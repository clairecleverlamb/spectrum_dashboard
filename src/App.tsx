import React, { useState } from 'react';
import { Provider, defaultTheme, lightTheme, View, Flex } from '@adobe/react-spectrum';
import { Sidebar } from './components/Sidebar';
import { TopNavbar } from './components/TopNavbar';
import { Dashboard } from './components/Dashboard';
import { TestSuites } from './components/TestSuites';
import { MemoryAnalysis } from './components/MemoryAnalysis';
import { DeviceMatrix } from './components/DeviceMatrix';
import { TestQueue } from './components/TestQueue';
import { AlertsPanel } from './components/AlertsPanel';
import { Settings } from './components/Settings';
import { RecentTestRuns } from './components/RecentTestRuns';
import { MemoryReportByDevice } from './components/MemoryReportByDevice';
import { HealthReport } from './components/HealthReport';

// Import all the dashboard page components
import { CrashRatePage } from './components/pages/CrashRatePage';
import { RecentSuiteRunsPage } from './components/pages/RecentSuiteRunsPage';
import { LatestFailuresPage } from './components/pages/LatestFailuresPage';
import { CrashesFailuresByCountPage } from './components/pages/CrashesFailuresByCountPage';
import { PRTestMemoryUsagePage } from './components/pages/PRTestMemoryUsagePage';

// Enhanced theme with Adobe Express styling
const customTheme = {
    ...lightTheme,
    global: {
        ...lightTheme.global,
        font: {
            ...lightTheme.global.font,
            family: {
                base: 'adobe-clean, source-sans-pro, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
            }
        }
    }
};

export default function App() {
    const [currentPage, setCurrentPage] = useState('health-report');
    const [currentEnvironment, setCurrentEnvironment] = useState('Production');

    const renderCurrentPage = () => {
        switch (currentPage) {
            case 'dashboard':
                return <Dashboard />;
            case 'crash-rate':
                return <CrashRatePage />;
            case 'test-suites':
                return <TestSuites />;
            case 'recent-suite-runs':
                return <RecentSuiteRunsPage />;
            case 'recent-test-runs':
                return <RecentTestRuns />;
            case 'memory-analysis':
                return <MemoryAnalysis />;
            case 'memory-by-device':
                return <MemoryReportByDevice />;
            case 'latest-failures':
                return <LatestFailuresPage />;
            case 'crashes-failures-count':
                return <CrashesFailuresByCountPage />;
            case 'test-queue':
                return <TestQueue />;
            case 'health-report':
                return <HealthReport />;
            case 'pr-memory-usage':
                return <PRTestMemoryUsagePage />;
            case 'device-matrix':
                return <DeviceMatrix />;
            case 'alerts':
                return <AlertsPanel />;
            case 'settings':
                return <Settings />;
            default:
                return <HealthReport />;
        }
    };

    return (
        <Provider theme={customTheme}>
            <View
                backgroundColor="gray-50"
                UNSAFE_style={{
                    fontFamily: 'adobe-clean, source-sans-pro, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                    minHeight: '100vh',
                    background: 'linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%)'
                }}
            >
                {/* Top Navigation with enhanced styling */}
                <TopNavbar
                    currentEnvironment={currentEnvironment}
                    onEnvironmentChange={setCurrentEnvironment}
                />

                {/* Sidebar Navigation with modern styling */}
                <Sidebar
                    currentPage={currentPage}
                    onPageChange={setCurrentPage}
                />

                {/* Main Content with improved spacing and styling */}
                <View
                    UNSAFE_style={{
                        marginLeft: '280px', // Account for fixed sidebar width
                        marginTop: '64px', // Account for fixed top navbar
                        padding: '32px', // Enhanced padding for better breathing room
                        minHeight: 'calc(100vh - 64px)',
                        overflow: 'auto',
                        background: 'transparent'
                    }}
                >
                    <View
                        UNSAFE_style={{
                            maxWidth: '1400px', // Constrain content width for better readability
                            margin: '0 auto' // Center content
                        }}
                    >
                        {renderCurrentPage()}
                    </View>
                </View>
            </View>
        </Provider>
    );
} 