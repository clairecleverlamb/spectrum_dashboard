import React from 'react';
import {
    Grid,
    View,
    Flex,
    Heading,
    Text,
    StatusLight,
    Badge,
    ActionButton,
    ButtonGroup,
    ProgressBar,
    ProgressCircle
} from '@adobe/react-spectrum';
import CheckmarkCircle from '@spectrum-icons/workflow/CheckmarkCircle';
import CloseCircle from '@spectrum-icons/workflow/CloseCircle';
import Clock from '@spectrum-icons/workflow/Clock';
import Refresh from '@spectrum-icons/workflow/Refresh';
import DataDownload from '@spectrum-icons/workflow/DataDownload';
import Alert from '@spectrum-icons/workflow/Alert';

// Overview statistics
const dashboardStats = {
    totalTests: 186,
    runningCount: 3,
    passCount: 172,
    failCount: 11,
    crashCount: 3,
    passRate: 92.5,
    avgExecutionTime: 67800,
    totalDevices: 7,
    onlineDevices: 5,
    offlineDevices: 1,
    maintenanceDevices: 1,
    activeAlerts: 2,
    acknowledgedAlerts: 1,
    totalSuites: 6,
    activeSuites: 2,
    queuedTests: 161,
    completedToday: 234
};

// Recent activity
const recentActivity = [
    {
        id: 1,
        type: 'test_completion',
        message: 'Test suite "Login & Authentication" completed successfully',
        timestamp: Date.now() - 600000, // 10 minutes ago
        status: 'success'
    },
    {
        id: 2,
        type: 'device_offline',
        message: 'iPad Pro went offline - battery maintenance',
        timestamp: Date.now() - 1800000, // 30 minutes ago
        status: 'warning'
    },
    {
        id: 3,
        type: 'test_failure',
        message: 'Image processing test failed on Android 13.0',
        timestamp: Date.now() - 3600000, // 1 hour ago
        status: 'error'
    },
    {
        id: 4,
        type: 'queue_start',
        message: 'Nightly regression suite started (186 tests)',
        timestamp: Date.now() - 5400000, // 1.5 hours ago
        status: 'info'
    }
];

const formatTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);

    if (hours > 0) return `${hours}h ${minutes % 60}m ago`;
    return `${minutes}m ago`;
};

const getActivityStatusColor = (status: string) => {
    switch (status) {
        case 'success': return 'positive';
        case 'warning': return 'notice';
        case 'error': return 'negative';
        case 'info': return 'info';
        default: return 'neutral';
    }
};

const getActivityIcon = (status: string) => {
    switch (status) {
        case 'success': return <CheckmarkCircle size="S" />;
        case 'warning': return <Alert size="S" />;
        case 'error': return <CloseCircle size="S" />;
        case 'info': return <Clock size="S" />;
        default: return <Clock size="S" />;
    }
};

export const Dashboard: React.FC = () => {
    return (
        <Flex direction="column" gap="size-300">
            {/* Header */}
            <Flex justifyContent="space-between" alignItems="center">
                <Heading level={1}>XScript Dashboard Overview</Heading>
                <ButtonGroup>
                    <ActionButton>
                        <Refresh />
                        <Text>Refresh</Text>
                    </ActionButton>
                    <ActionButton>
                        <DataDownload />
                        <Text>Export Report</Text>
                    </ActionButton>
                </ButtonGroup>
            </Flex>

            {/* System Status Banner */}
            <View
                backgroundColor="green-100"
                borderWidth="thin"
                borderColor="green-300"
                borderRadius="medium"
                padding="size-300"
            >
                <Flex alignItems="center" gap="size-200">
                    <StatusLight variant="positive">
                        <CheckmarkCircle size="M" />
                        System Healthy
                    </StatusLight>
                    <Text>All core services operational • {dashboardStats.onlineDevices}/{dashboardStats.totalDevices} devices online • {dashboardStats.passRate}% success rate</Text>
                </Flex>
            </View>

            {/* Key Metrics */}
            <Grid columns="repeat(4, 1fr)" gap="size-300">
                <View
                    backgroundColor="blue-100"
                    borderWidth="thin"
                    borderColor="blue-300"
                    borderRadius="medium"
                    padding="size-300"
                >
                    <Flex direction="column" alignItems="center" gap="size-150">
                        <Text UNSAFE_style={{ fontSize: '32px', fontWeight: 600, color: 'var(--spectrum-global-color-blue-600)' }}>
                            {dashboardStats.totalTests}
                        </Text>
                        <Text UNSAFE_style={{ fontSize: '14px', fontWeight: 500 }}>Total Tests</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            {dashboardStats.runningCount} running
                        </Text>
                    </Flex>
                </View>

                <View
                    backgroundColor="green-100"
                    borderWidth="thin"
                    borderColor="green-300"
                    borderRadius="medium"
                    padding="size-300"
                >
                    <Flex direction="column" alignItems="center" gap="size-150">
                        <Text UNSAFE_style={{ fontSize: '32px', fontWeight: 600, color: 'var(--spectrum-global-color-green-600)' }}>
                            {dashboardStats.passRate}%
                        </Text>
                        <Text UNSAFE_style={{ fontSize: '14px', fontWeight: 500 }}>Success Rate</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            {dashboardStats.passCount} passed
                        </Text>
                    </Flex>
                </View>

                <View
                    backgroundColor="orange-100"
                    borderWidth="thin"
                    borderColor="orange-300"
                    borderRadius="medium"
                    padding="size-300"
                >
                    <Flex direction="column" alignItems="center" gap="size-150">
                        <Text UNSAFE_style={{ fontSize: '32px', fontWeight: 600, color: 'var(--spectrum-global-color-orange-600)' }}>
                            {dashboardStats.onlineDevices}
                        </Text>
                        <Text UNSAFE_style={{ fontSize: '14px', fontWeight: 500 }}>Devices Online</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            of {dashboardStats.totalDevices} total
                        </Text>
                    </Flex>
                </View>

                <View
                    backgroundColor="red-100"
                    borderWidth="thin"
                    borderColor="red-300"
                    borderRadius="medium"
                    padding="size-300"
                >
                    <Flex direction="column" alignItems="center" gap="size-150">
                        <Text UNSAFE_style={{ fontSize: '32px', fontWeight: 600, color: 'var(--spectrum-global-color-red-600)' }}>
                            {dashboardStats.activeAlerts}
                        </Text>
                        <Text UNSAFE_style={{ fontSize: '14px', fontWeight: 500 }}>Active Alerts</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            requires attention
                        </Text>
                    </Flex>
                </View>
            </Grid>

            <Grid columns="2fr 1fr" gap="size-400">
                {/* Test Progress Overview */}
                <View
                    backgroundColor="white"
                    borderWidth="thin"
                    borderColor="gray-300"
                    borderRadius="medium"
                    padding="size-300"
                >
                    <Heading level={3} marginBottom="size-200">Test Execution Overview</Heading>

                    <Flex direction="column" gap="size-200">
                        <View>
                            <Flex justifyContent="space-between" alignItems="center" marginBottom="size-100">
                                <Text UNSAFE_style={{ fontSize: '14px', fontWeight: 500 }}>
                                    Passed Tests ({dashboardStats.passCount})
                                </Text>
                                <Text UNSAFE_style={{ fontSize: '14px' }}>
                                    {((dashboardStats.passCount / dashboardStats.totalTests) * 100).toFixed(1)}%
                                </Text>
                            </Flex>
                            <ProgressBar
                                value={dashboardStats.passCount}
                                maxValue={dashboardStats.totalTests}
                                variant="positive"
                            />
                        </View>

                        <View>
                            <Flex justifyContent="space-between" alignItems="center" marginBottom="size-100">
                                <Text UNSAFE_style={{ fontSize: '14px', fontWeight: 500 }}>
                                    Failed Tests ({dashboardStats.failCount})
                                </Text>
                                <Text UNSAFE_style={{ fontSize: '14px' }}>
                                    {((dashboardStats.failCount / dashboardStats.totalTests) * 100).toFixed(1)}%
                                </Text>
                            </Flex>
                            <ProgressBar
                                value={dashboardStats.failCount}
                                maxValue={dashboardStats.totalTests}
                                variant="negative"
                            />
                        </View>

                        <View>
                            <Flex justifyContent="space-between" alignItems="center" marginBottom="size-100">
                                <Text UNSAFE_style={{ fontSize: '14px', fontWeight: 500 }}>
                                    Running Tests ({dashboardStats.runningCount})
                                </Text>
                                <Text UNSAFE_style={{ fontSize: '14px' }}>
                                    {((dashboardStats.runningCount / dashboardStats.totalTests) * 100).toFixed(1)}%
                                </Text>
                            </Flex>
                            <ProgressBar
                                value={dashboardStats.runningCount}
                                maxValue={dashboardStats.totalTests}
                                variant="info"
                            />
                        </View>
                    </Flex>

                    {/* Device Status */}
                    <Heading level={4} marginTop="size-400" marginBottom="size-200">Device Fleet Status</Heading>
                    <Grid columns="repeat(3, 1fr)" gap="size-200">
                        <View backgroundColor="green-100" padding="size-150" borderRadius="medium">
                            <Flex direction="column" alignItems="center">
                                <Text UNSAFE_style={{ fontSize: '20px', fontWeight: 600 }}>
                                    {dashboardStats.onlineDevices}
                                </Text>
                                <Text UNSAFE_style={{ fontSize: '12px' }}>Online</Text>
                            </Flex>
                        </View>
                        <View backgroundColor="gray-200" padding="size-150" borderRadius="medium">
                            <Flex direction="column" alignItems="center">
                                <Text UNSAFE_style={{ fontSize: '20px', fontWeight: 600 }}>
                                    {dashboardStats.offlineDevices}
                                </Text>
                                <Text UNSAFE_style={{ fontSize: '12px' }}>Offline</Text>
                            </Flex>
                        </View>
                        <View backgroundColor="blue-100" padding="size-150" borderRadius="medium">
                            <Flex direction="column" alignItems="center">
                                <Text UNSAFE_style={{ fontSize: '20px', fontWeight: 600 }}>
                                    {dashboardStats.maintenanceDevices}
                                </Text>
                                <Text UNSAFE_style={{ fontSize: '12px' }}>Maintenance</Text>
                            </Flex>
                        </View>
                    </Grid>
                </View>

                {/* Recent Activity */}
                <View
                    backgroundColor="white"
                    borderWidth="thin"
                    borderColor="gray-300"
                    borderRadius="medium"
                    padding="size-300"
                >
                    <Heading level={3} marginBottom="size-200">Recent Activity</Heading>

                    <Flex direction="column" gap="size-200">
                        {recentActivity.map((activity) => (
                            <View
                                key={activity.id}
                                backgroundColor="gray-50"
                                borderRadius="medium"
                                padding="size-150"
                            >
                                <Flex alignItems="flex-start" gap="size-150">
                                    <StatusLight variant={getActivityStatusColor(activity.status)}>
                                        {getActivityIcon(activity.status)}
                                    </StatusLight>
                                    <Flex direction="column" flex="1" gap="size-50">
                                        <Text UNSAFE_style={{ fontSize: '13px', fontWeight: 500 }}>
                                            {activity.message}
                                        </Text>
                                        <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)' }}>
                                            {formatTime(activity.timestamp)}
                                        </Text>
                                    </Flex>
                                </Flex>
                            </View>
                        ))}
                    </Flex>

                    <ActionButton
                        variant="secondary"
                        width="100%"
                        marginTop="size-200"
                    >
                        <Text>View All Activity</Text>
                    </ActionButton>
                </View>
            </Grid>

            {/* Quick Actions */}
            <View
                backgroundColor="white"
                borderWidth="thin"
                borderColor="gray-300"
                borderRadius="medium"
                padding="size-300"
            >
                <Heading level={3} marginBottom="size-200">Quick Actions</Heading>
                <Grid columns="repeat(4, 1fr)" gap="size-200">
                    <ActionButton variant="primary">
                        <Text>Run New Test Suite</Text>
                    </ActionButton>
                    <ActionButton variant="secondary">
                        <Text>View Test Queue</Text>
                    </ActionButton>
                    <ActionButton variant="secondary">
                        <Text>Device Management</Text>
                    </ActionButton>
                    <ActionButton variant="secondary">
                        <Text>System Health</Text>
                    </ActionButton>
                </Grid>
            </View>

            {/* AI Insights */}
            <View
                backgroundColor="blue-100"
                borderWidth="thin"
                borderColor="blue-300"
                borderRadius="medium"
                padding="size-300"
            >
                <Heading level={3} marginBottom="size-200">🤖 Adobe AI Dashboard Insights</Heading>
                <Grid columns="repeat(2, 1fr)" gap="size-300">
                    <Flex direction="column" gap="size-150">
                        <Text><strong>• System Performance:</strong> Operating at 92.5% efficiency - excellent performance</Text>
                        <Text><strong>• Test Trends:</strong> 234 tests completed today, 15% increase from yesterday</Text>
                        <Text><strong>• Device Optimization:</strong> iPhone 15 Pro showing best performance metrics</Text>
                    </Flex>
                    <Flex direction="column" gap="size-150">
                        <Text><strong>• Alert Priority:</strong> 2 active alerts require attention within next hour</Text>
                        <Text><strong>• Capacity Planning:</strong> Current load at 78% - consider scaling for peak hours</Text>
                        <Text><strong>• Reliability Score:</strong> 99.2% uptime maintained across all services this week</Text>
                    </Flex>
                </Grid>
            </View>
        </Flex>
    );
}; 