import React, { useState, useEffect } from 'react';
import {
    Grid,
    View,
    Flex,
    Heading,
    Text,
    ProgressBar,
    StatusLight,
    Badge,
    ActionButton,
    ButtonGroup,
    Picker,
    Item,
    ProgressCircle,
    Dialog,
    DialogTrigger,
    Content,
    Header,
    Divider,
    Button
} from '@adobe/react-spectrum';
import GraphBarVertical from '@spectrum-icons/workflow/GraphBarVertical';
import DeviceDesktop from '@spectrum-icons/workflow/DeviceDesktop';
import Clock from '@spectrum-icons/workflow/Clock';
import Alert from '@spectrum-icons/workflow/Alert';
import DataDownload from '@spectrum-icons/workflow/DataDownload';
import Refresh from '@spectrum-icons/workflow/Refresh';
import CheckmarkCircle from '@spectrum-icons/workflow/CheckmarkCircle';
import CloseCircle from '@spectrum-icons/workflow/CloseCircle';
import Pending from '@spectrum-icons/workflow/Pending';
import ViewDetail from '@spectrum-icons/workflow/ViewDetail';

import {
    mockDashboardStats,
    mockTestSuites,
    mockRecentTests,
    mockDeviceMatrix,
    mockAlerts
} from '../data/mockData';

interface MetricCardProps {
    title: string;
    value: string | number;
    change?: string;
    changeType?: 'positive' | 'negative' | 'neutral';
    icon: React.ComponentType<any>;
    color?: string;
}

interface TestSession {
    id: string;
    suiteName: string;
    testName: string;
    status: 'pass' | 'fail' | 'running' | 'pending';
    platform: string;
    duration: number;
    memoryPeak: number;
    startTime: string;
}

const MetricCard: React.FC<MetricCardProps> = ({
    title,
    value,
    change,
    changeType = 'neutral',
    icon: Icon,
    color = 'blue'
}) => {
    const getChangeColor = () => {
        switch (changeType) {
            case 'positive': return 'positive';
            case 'negative': return 'negative';
            default: return 'neutral';
        }
    };

    return (
        <View
            backgroundColor="gray-50"
            borderWidth="thin"
            borderColor="gray-300"
            borderRadius="medium"
            padding="size-300"
            UNSAFE_style={{ height: '140px', minHeight: '140px' }}
        >
            <Flex direction="column" height="100%" justifyContent="space-between">
                <Flex justifyContent="space-between" alignItems="flex-start">
                    <View flex="1">
                        <Text UNSAFE_style={{
                            fontSize: '14px',
                            color: 'var(--spectrum-global-color-gray-600)',
                            marginBottom: '8px',
                            fontWeight: 500
                        }}>
                            {title}
                        </Text>
                        <Heading level={3} UNSAFE_style={{
                            margin: 0,
                            fontSize: '32px',
                            fontWeight: 600,
                            lineHeight: '1.2'
                        }}>
                            {value}
                        </Heading>
                    </View>
                    <View
                        UNSAFE_style={{
                            padding: '12px',
                            borderRadius: '12px',
                            backgroundColor: `var(--spectrum-global-color-${color}-200)`,
                            color: `var(--spectrum-global-color-${color}-700)`,
                            flexShrink: 0,
                            marginLeft: '16px'
                        }}
                    >
                        <Icon size="M" />
                    </View>
                </Flex>
                {change && (
                    <View marginTop="size-150">
                        <StatusLight variant={getChangeColor()}>
                            <Text UNSAFE_style={{ fontSize: '13px', fontWeight: 500 }}>
                                {change}
                            </Text>
                        </StatusLight>
                    </View>
                )}
            </Flex>
        </View>
    );
};

export const DashboardOverview: React.FC = () => {
    const [overviewData, setOverviewData] = useState<any>(null);
    const [recentTests, setRecentTests] = useState<TestSession[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [timeRange, setTimeRange] = useState('24h');
    const [selectedPlatform, setSelectedPlatform] = useState('all');
    const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
    const [selectedTest, setSelectedTest] = useState<any>(null);

    // Load comprehensive mock data
    useEffect(() => {
        setIsLoading(true);

        // Use comprehensive mock data from data file
        setOverviewData({
            suiteOverview: mockTestSuites,
            activeTests: mockRecentTests.filter(test => test.status === 'running'),
            deviceMatrix: mockDeviceMatrix,
            recentAlerts: mockAlerts
        });

        setRecentTests(mockRecentTests);
        setError(null);
        setIsLoading(false);
    }, []); // Only run once on mount

    const loadOverviewData = () => {
        // Manual refresh function - simulates data refresh
        console.log('Refresh requested - using comprehensive mock data');
        setLastUpdate(new Date());
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'pass': return <CheckmarkCircle size="S" />;
            case 'fail': return <CloseCircle size="S" />;
            case 'running': return <ProgressCircle size="S" isIndeterminate />;
            default: return <Pending size="S" />;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pass': return 'positive';
            case 'fail': return 'negative';
            case 'running': return 'info';
            default: return 'neutral';
        }
    };

    const calculatePassRate = (data: any) => {
        if (!data || !data.suiteOverview) return 0;
        const total = data.suiteOverview.reduce((sum: number, suite: any) => sum + suite.totalTests, 0);
        const passed = data.suiteOverview.reduce((sum: number, suite: any) => sum + suite.passCount, 0);
        return total > 0 ? Math.round((passed / total) * 100) : 0;
    };

    const formatDuration = (ms: number) => {
        if (ms < 1000) return `${ms}ms`;
        if (ms < 60000) return `${(ms / 1000).toFixed(1)}s`;
        return `${(ms / 60000).toFixed(1)}m`;
    };

    const formatMemory = (bytes: number) => {
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
        return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
    };

    if (isLoading) {
        return (
            <Flex justifyContent="center" alignItems="center" height="400px">
                <ProgressCircle size="L" isIndeterminate />
                <Text marginStart="size-200">Loading dashboard overview...</Text>
            </Flex>
        );
    }

    if (error) {
        return (
            <View
                backgroundColor="negative"
                padding="size-200"
                borderRadius="medium"
            >
                <Text color="white">
                    <Alert size="S" /> {error}
                </Text>
            </View>
        );
    }

    const passRate = calculatePassRate(overviewData);
    const activeTests = overviewData?.activeTests?.length || 0;
    const totalDevices = overviewData?.deviceMatrix?.length || 0;
    const recentAlerts = overviewData?.recentAlerts?.length || 0;

    return (
        <Flex direction="column" gap="size-300">
            {/* Header with Controls */}
            <Flex justifyContent="space-between" alignItems="center">
                <Heading level={1}>Dashboard Overview</Heading>
                <Flex gap="size-200" alignItems="center">
                    <Picker
                        label="Time Range"
                        selectedKey={timeRange}
                        onSelectionChange={(key) => setTimeRange(key as string)}
                        width="size-1600"
                    >
                        <Item key="1h">Last Hour</Item>
                        <Item key="6h">Last 6 Hours</Item>
                        <Item key="24h">Last 24 Hours</Item>
                        <Item key="7d">Last 7 Days</Item>
                        <Item key="30d">Last 30 Days</Item>
                    </Picker>

                    <Picker
                        label="Platform"
                        selectedKey={selectedPlatform}
                        onSelectionChange={(key) => setSelectedPlatform(key as string)}
                        width="size-1200"
                    >
                        <Item key="all">All Platforms</Item>
                        <Item key="ios">iOS</Item>
                        <Item key="android">Android</Item>
                        <Item key="web">Web</Item>
                    </Picker>

                    <ButtonGroup>
                        <ActionButton onPress={loadOverviewData}>
                            <Refresh />
                            <Text>Refresh</Text>
                        </ActionButton>
                        <ActionButton>
                            <DataDownload />
                            <Text>Export</Text>
                        </ActionButton>
                    </ButtonGroup>
                </Flex>
            </Flex>

            {/* Key Metrics */}
            <Grid columns="repeat(4, 1fr)" gap="size-300">
                <MetricCard
                    title="Pass Rate"
                    value={`${passRate}%`}
                    change="+2.1% vs yesterday"
                    changeType="positive"
                    icon={CheckmarkCircle}
                    color="green"
                />
                <MetricCard
                    title="Active Tests"
                    value={activeTests}
                    change={`${mockDashboardStats.runningCount} running now`}
                    changeType="info"
                    icon={Clock}
                    color="blue"
                />
                <MetricCard
                    title="Total Devices"
                    value={totalDevices}
                    change={`${mockDashboardStats.onlineDevices} online • ${mockDashboardStats.offlineDevices} offline`}
                    changeType="positive"
                    icon={DeviceDesktop}
                    color="purple"
                />
                <MetricCard
                    title="Active Alerts"
                    value={recentAlerts}
                    change={recentAlerts > 0 ? `${mockDashboardStats.acknowledgedAlerts} acknowledged` : "All systems normal"}
                    changeType={recentAlerts > 0 ? "negative" : "positive"}
                    icon={Alert}
                    color={recentAlerts > 0 ? "red" : "green"}
                />
            </Grid>

            {/* Additional Metrics Row */}
            <Grid columns="repeat(3, 1fr)" gap="size-300">
                <MetricCard
                    title="Tests Completed Today"
                    value={mockDashboardStats.completedToday}
                    change={`${mockDashboardStats.queuedTests} queued`}
                    changeType="info"
                    icon={GraphBarVertical}
                    color="blue"
                />
                <MetricCard
                    title="Average Memory Usage"
                    value={`${Math.round(mockDashboardStats.memoryUsage.avg / (1024 * 1024))}MB`}
                    change={`Peak: ${Math.round(mockDashboardStats.memoryUsage.peak / (1024 * 1024))}MB`}
                    changeType="neutral"
                    icon={DeviceDesktop}
                    color="orange"
                />
                <MetricCard
                    title="Average CPU Usage"
                    value={`${mockDashboardStats.cpuUsage.avg.toFixed(1)}%`}
                    change={`Peak: ${mockDashboardStats.cpuUsage.peak.toFixed(1)}%`}
                    changeType="neutral"
                    icon={GraphBarVertical}
                    color="indigo"
                />
            </Grid>

            {/* Charts and Analysis */}
            <Grid columns="repeat(2, 1fr)" gap="size-300">
                {/* Test Trends Chart */}
                <View
                    backgroundColor="gray-50"
                    borderWidth="thin"
                    borderColor="gray-300"
                    borderRadius="medium"
                >
                    <View padding="size-300">
                        <Heading level={3} marginBottom="size-200">
                            Test Execution Trends
                        </Heading>
                        <View
                            height="size-3000"
                            backgroundColor="gray-100"
                            borderRadius="medium"
                            UNSAFE_style={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center'
                            }}
                        >
                            <Text>
                                <GraphBarVertical size="L" />
                                <br />
                                Chart visualization would go here
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Platform Distribution */}
                <View
                    backgroundColor="gray-50"
                    borderWidth="thin"
                    borderColor="gray-300"
                    borderRadius="medium"
                >
                    <View padding="size-300">
                        <Heading level={3} marginBottom="size-200">
                            Platform Distribution
                        </Heading>
                        <Flex direction="column" gap="size-150">
                            {overviewData?.suiteOverview?.slice(0, 5).map((suite: any, index: number) => (
                                <Flex key={index} justifyContent="space-between" alignItems="center">
                                    <Text>{suite.suiteName}</Text>
                                    <Flex alignItems="center" gap="size-100">
                                        <ProgressBar
                                            value={suite.passCount}
                                            maxValue={suite.totalTests}
                                            width="size-1600"
                                            variant="positive"
                                        />
                                        <Text UNSAFE_style={{ minWidth: '60px', textAlign: 'right' }}>
                                            {suite.passCount}/{suite.totalTests}
                                        </Text>
                                    </Flex>
                                </Flex>
                            ))}
                        </Flex>
                    </View>
                </View>
            </Grid>

            {/* Recent Test Results */}
            <View
                backgroundColor="gray-50"
                borderWidth="thin"
                borderColor="gray-300"
                borderRadius="medium"
            >
                <View padding="size-300">
                    <Flex justifyContent="space-between" alignItems="center" marginBottom="size-200">
                        <Heading level={3}>Recent Test Results</Heading>
                        <ActionButton variant="secondary">View All</ActionButton>
                    </Flex>

                    <View
                        borderWidth="thin"
                        borderColor="gray-300"
                        borderRadius="medium"
                        overflow="hidden"
                    >
                        <View
                            backgroundColor="gray-75"
                            padding="size-150"
                            borderBottomWidth="thin"
                            borderBottomColor="gray-300"
                        >
                            <Grid columns="2fr 2fr 1fr 1fr 1fr 1fr 1fr" gap="size-200">
                                <Text><strong>Test Name</strong></Text>
                                <Text><strong>Suite</strong></Text>
                                <Text><strong>Platform</strong></Text>
                                <Text><strong>Device</strong></Text>
                                <Text><strong>Status</strong></Text>
                                <Text><strong>Duration</strong></Text>
                                <Text><strong>Memory</strong></Text>
                            </Grid>
                        </View>

                        {recentTests.map((test, index) => (
                            <View
                                key={test.id}
                                padding="size-150"
                                backgroundColor={index % 2 === 0 ? 'gray-50' : 'white'}
                                borderBottomWidth={index < recentTests.length - 1 ? 'thin' : undefined}
                                borderBottomColor="gray-200"
                                UNSAFE_style={{
                                    cursor: 'pointer',
                                    transition: 'background-color 0.2s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = 'var(--spectrum-global-color-blue-100)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = index % 2 === 0 ? 'var(--spectrum-global-color-gray-50)' : 'white';
                                }}
                                onClick={() => setSelectedTest(test)}
                            >
                                <Grid columns="2fr 2fr 1fr 1fr 1fr 1fr 1fr" gap="size-200" alignItems="center">
                                    <View>
                                        <Flex alignItems="center" gap="size-100">
                                            <Text UNSAFE_style={{ fontWeight: 500 }}>{test.testName}</Text>
                                            <ViewDetail size="S" UNSAFE_style={{ color: 'var(--spectrum-global-color-blue-600)' }} />
                                        </Flex>
                                        {test.fragments && test.fragments.length > 0 && (
                                            <Text UNSAFE_style={{
                                                fontSize: '11px',
                                                color: 'var(--spectrum-global-color-gray-600)',
                                                marginTop: '2px'
                                            }}>
                                                {test.fragments.slice(0, 2).join(', ')}
                                                {test.fragments.length > 2 && ` +${test.fragments.length - 2} more`}
                                            </Text>
                                        )}
                                    </View>
                                    <Text>{test.suiteName}</Text>
                                    <Badge variant="neutral">{test.platform}</Badge>
                                    <Text UNSAFE_style={{ fontSize: '12px' }}>{test.device}</Text>
                                    <StatusLight variant={getStatusColor(test.status)}>
                                        {getStatusIcon(test.status)} {test.status}
                                    </StatusLight>
                                    <Text>
                                        {test.duration ? formatDuration(test.duration) : 'Running...'}
                                    </Text>
                                    <Text>{formatMemory(test.memoryPeak)}</Text>
                                </Grid>
                            </View>
                        ))}
                    </View>
                </View>
            </View>

            {/* Test Details Dialog */}
            {selectedTest && (
                <Dialog isOpen={!!selectedTest} onDismiss={() => setSelectedTest(null)} size="L">
                    <Header>
                        <Heading level={2}>Test Run Details</Heading>
                    </Header>
                    <Divider />
                    <Content>
                        <Flex direction="column" gap="size-300">
                            {/* Test Overview */}
                            <View>
                                <Heading level={3} marginBottom="size-200">Test Overview</Heading>
                                <Grid columns="repeat(2, 1fr)" gap="size-300">
                                    <View>
                                        <Text><strong>Test Name:</strong> {selectedTest.testName}</Text>
                                        <Text><strong>Suite:</strong> {selectedTest.suiteName}</Text>
                                        <Text><strong>Session ID:</strong> {selectedTest.sessionId}</Text>
                                        <Text><strong>Platform:</strong> {selectedTest.platform}</Text>
                                        <Text><strong>Device:</strong> {selectedTest.device}</Text>
                                    </View>
                                    <View>
                                        <Text><strong>Status:</strong> <StatusLight variant={getStatusColor(selectedTest.status)}>{selectedTest.status}</StatusLight></Text>
                                        <Text><strong>Duration:</strong> {selectedTest.duration ? formatDuration(selectedTest.duration) : 'Running...'}</Text>
                                        <Text><strong>Memory Peak:</strong> {formatMemory(selectedTest.memoryPeak)}</Text>
                                        <Text><strong>CPU Peak:</strong> {selectedTest.cpuPeak?.toFixed(1)}%</Text>
                                        <Text><strong>Screenshots:</strong> {selectedTest.screenshots}</Text>
                                    </View>
                                </Grid>
                            </View>

                            {/* Fragment Details */}
                            {selectedTest.fragments && selectedTest.fragments.length > 0 && (
                                <View>
                                    <Heading level={3} marginBottom="size-200">Test Fragments</Heading>
                                    <Grid columns="repeat(3, 1fr)" gap="size-150">
                                        {selectedTest.fragments.map((fragment: string, index: number) => (
                                            <Badge key={index} variant="info">{fragment}</Badge>
                                        ))}
                                    </Grid>
                                </View>
                            )}

                            {/* Error Details */}
                            {selectedTest.errors && selectedTest.errors.length > 0 && (
                                <View>
                                    <Heading level={3} marginBottom="size-200">Errors</Heading>
                                    {selectedTest.errors.map((error: any, index: number) => (
                                        <View key={index} backgroundColor="negative" padding="size-200" borderRadius="medium" marginBottom="size-150">
                                            <Text color="white">
                                                <strong>{error.severity.toUpperCase()}:</strong> {error.message}
                                            </Text>
                                            <Text color="white" UNSAFE_style={{ fontSize: '12px', opacity: 0.8 }}>
                                                Fragment: {error.fragment} • {new Date(error.timestamp).toLocaleString()}
                                            </Text>
                                        </View>
                                    ))}
                                </View>
                            )}

                            {/* Performance Metrics */}
                            <View>
                                <Heading level={3} marginBottom="size-200">Performance Metrics</Heading>
                                <Grid columns="repeat(2, 1fr)" gap="size-300">
                                    <View backgroundColor="gray-100" padding="size-200" borderRadius="medium">
                                        <Text><strong>Network Requests:</strong> {selectedTest.networkRequests}</Text>
                                        <Text><strong>Start Time:</strong> {new Date(selectedTest.startTime).toLocaleString()}</Text>
                                        {selectedTest.endTime && (
                                            <Text><strong>End Time:</strong> {new Date(selectedTest.endTime).toLocaleString()}</Text>
                                        )}
                                    </View>
                                    <View backgroundColor="gray-100" padding="size-200" borderRadius="medium">
                                        <Text><strong>OS Version:</strong> {selectedTest.osVersion}</Text>
                                        <Text><strong>Total Screenshots:</strong> {selectedTest.screenshots}</Text>
                                        <Text><strong>Test ID:</strong> {selectedTest.id}</Text>
                                    </View>
                                </Grid>
                            </View>
                        </Flex>
                    </Content>
                    <ButtonGroup>
                        <Button variant="secondary" onPress={() => setSelectedTest(null)}>
                            Close
                        </Button>
                        <Button variant="primary">
                            <DataDownload />
                            <Text>Export Report</Text>
                        </Button>
                    </ButtonGroup>
                </Dialog>
            )}
        </Flex>
    );
}; 