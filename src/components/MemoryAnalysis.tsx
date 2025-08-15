import React, { useState } from 'react';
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
    SearchField
} from '@adobe/react-spectrum';
import GraphBarVertical from '@spectrum-icons/workflow/GraphBarVertical';
import ChevronUp from '@spectrum-icons/workflow/ChevronUp';
import ChevronDown from '@spectrum-icons/workflow/ChevronDown';
import Refresh from '@spectrum-icons/workflow/Refresh';
import DataDownload from '@spectrum-icons/workflow/DataDownload';
import Alert from '@spectrum-icons/workflow/Alert';

import { mockTestSessions, mockTestSuites, mockDashboardStats } from '../data/mockData';

const formatMemory = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
};

interface MemoryMetricCardProps {
    title: string;
    current: string;
    baseline: string;
    trend: 'up' | 'down' | 'stable';
    severity?: 'normal' | 'warning' | 'critical';
}

const MemoryMetricCard: React.FC<MemoryMetricCardProps> = ({
    title,
    current,
    baseline,
    trend,
    severity = 'normal'
}) => {
    const getTrendIcon = () => {
        if (trend === 'up') return <ChevronUp size="S" UNSAFE_style={{ color: 'var(--spectrum-global-color-red-600)' }} />;
        if (trend === 'down') return <ChevronDown size="S" UNSAFE_style={{ color: 'var(--spectrum-global-color-green-600)' }} />;
        return null;
    };

    const getSeverityColor = () => {
        switch (severity) {
            case 'warning': return 'orange';
            case 'critical': return 'red';
            default: return 'blue';
        }
    };

    return (
        <View
            backgroundColor="gray-50"
            borderWidth="thin"
            borderColor="gray-300"
            borderRadius="medium"
            padding="size-300"
        >
            <Flex direction="column" gap="size-150">
                <Flex justifyContent="space-between" alignItems="center">
                    <Text UNSAFE_style={{ fontSize: '14px', fontWeight: 500 }}>{title}</Text>
                    <Badge variant={getSeverityColor() as any}>{severity}</Badge>
                </Flex>
                <Heading level={4} UNSAFE_style={{ margin: 0, fontSize: '24px', fontWeight: 600 }}>
                    {current}
                </Heading>
                <Flex alignItems="center" gap="size-100">
                    {getTrendIcon()}
                    <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                        Baseline: {baseline}
                    </Text>
                </Flex>
            </Flex>
        </View>
    );
};

export const MemoryAnalysis: React.FC = () => {
    const [timeRange, setTimeRange] = useState('24h');
    const [selectedSuite, setSelectedSuite] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    // Calculate memory analytics from mock data
    const memoryAnalytics = {
        avgMemoryUsage: mockDashboardStats.memoryUsage.avg,
        peakMemoryUsage: mockDashboardStats.memoryUsage.peak,
        memoryLeaks: 3,
        gcFrequency: 145,
        memoryGrowthRate: 12.5,
        totalSessions: mockTestSessions.length
    };

    const memoryBySuite = mockTestSuites.map(suite => ({
        suiteName: suite.suiteName,
        avgMemory: suite.memoryUsage.avg,
        peakMemory: suite.memoryUsage.peak,
        testCount: suite.totalTests,
        status: suite.memoryUsage.peak > 800 * 1024 * 1024 ? 'warning' : 'normal'
    }));

    const filteredSuites = memoryBySuite.filter(suite =>
        selectedSuite === 'all' || suite.suiteName === selectedSuite
    ).filter(suite =>
        searchQuery === '' || suite.suiteName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <Flex direction="column" gap="size-300">
            {/* Header with Controls */}
            <Flex justifyContent="space-between" alignItems="center">
                <Heading level={1}>Memory Analysis</Heading>
                <Flex gap="size-200" alignItems="center">
                    <SearchField
                        placeholder="Search test suites..."
                        value={searchQuery}
                        onChange={setSearchQuery}
                        width="size-2400"
                    />

                    <Picker
                        label="Test Suite"
                        selectedKey={selectedSuite}
                        onSelectionChange={(key) => setSelectedSuite(key as string)}
                        width="size-1600"
                    >
                        <Item key="all">All Suites</Item>
                        {mockTestSuites.map(suite => (
                            <Item key={suite.suiteName}>{suite.suiteName}</Item>
                        ))}
                    </Picker>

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

                    <ButtonGroup>
                        <ActionButton>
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

            {/* Memory Metrics Overview */}
            <Grid columns="repeat(4, 1fr)" gap="size-300">
                <MemoryMetricCard
                    title="Average Memory Usage"
                    current={formatMemory(memoryAnalytics.avgMemoryUsage)}
                    baseline="380MB"
                    trend="up"
                    severity="warning"
                />
                <MemoryMetricCard
                    title="Peak Memory Usage"
                    current={formatMemory(memoryAnalytics.peakMemoryUsage)}
                    baseline="900MB"
                    trend="up"
                    severity="critical"
                />
                <MemoryMetricCard
                    title="Memory Leaks Detected"
                    current={memoryAnalytics.memoryLeaks.toString()}
                    baseline="1"
                    trend="up"
                    severity="warning"
                />
                <MemoryMetricCard
                    title="GC Frequency (per min)"
                    current={memoryAnalytics.gcFrequency.toString()}
                    baseline="120"
                    trend="up"
                    severity="normal"
                />
            </Grid>

            {/* Memory Trends Chart */}
            <Grid columns="repeat(2, 1fr)" gap="size-300">
                <View
                    backgroundColor="white"
                    borderWidth="thin"
                    borderColor="gray-300"
                    borderRadius="medium"
                    padding="size-300"
                >
                    <Heading level={3} marginBottom="size-200">Memory Usage Trends</Heading>
                    <View
                        height="size-3000"
                        backgroundColor="gray-50"
                        borderRadius="medium"
                        position="relative"
                        padding="size-200"
                        overflow="hidden"
                    >
                        {/* Chart container */}
                        <View height="100%" position="relative">
                            {/* Grid lines */}
                            <View position="absolute" width="100%" height="100%">
                                {[0, 25, 50, 75, 100].map((percent) => (
                                    <View
                                        key={percent}
                                        position="absolute"
                                        width="100%"
                                        height="1px"
                                        backgroundColor="gray-300"
                                        top={`${100 - percent}%`}
                                        UNSAFE_style={{ transform: 'translateY(-0.5px)' }}
                                    />
                                ))}
                            </View>

                            {/* Memory usage data points (line chart simulation) */}
                            <Flex height="100%" alignItems="end" justifyContent="space-between" gap="size-25">
                                {Array.from({ length: 20 }, (_, index) => {
                                    const baseValue = 400 + Math.sin(index * 0.5) * 150;
                                    const randomVariation = Math.random() * 100 - 50;
                                    const memoryValue = Math.max(200, baseValue + randomVariation);
                                    const height = (memoryValue / 700) * 100;
                                    return (
                                        <View
                                            key={index}
                                            backgroundColor="blue-500"
                                            width="size-40"
                                            height={`${height}%`}
                                            borderRadius="small"
                                            UNSAFE_style={{
                                                transition: 'all 0.3s ease',
                                                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                                            }}
                                        />
                                    );
                                })}
                            </Flex>
                        </View>

                        {/* Y-axis labels */}
                        <View
                            position="absolute"
                            left="size-negative-400"
                            top="0"
                            height="100%"
                            width="size-400"
                        >
                            <Flex direction="column" justifyContent="space-between" height="100%" alignItems="end" paddingEnd="size-100">
                                <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)', fontWeight: 500 }}>700MB</Text>
                                <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)', fontWeight: 500 }}>525MB</Text>
                                <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)', fontWeight: 500 }}>350MB</Text>
                                <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)', fontWeight: 500 }}>175MB</Text>
                                <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)', fontWeight: 500 }}>0MB</Text>
                            </Flex>
                        </View>

                        {/* X-axis time labels */}
                        <View
                            position="absolute"
                            bottom="size-negative-300"
                            left="0"
                            width="100%"
                            height="size-300"
                        >
                            <Flex justifyContent="space-between" alignItems="start" paddingTop="size-100">
                                <Text UNSAFE_style={{ fontSize: '10px', color: 'var(--spectrum-global-color-gray-600)' }}>06/30</Text>
                                <Text UNSAFE_style={{ fontSize: '10px', color: 'var(--spectrum-global-color-gray-600)' }}>07/02</Text>
                                <Text UNSAFE_style={{ fontSize: '10px', color: 'var(--spectrum-global-color-gray-600)' }}>07/04</Text>
                                <Text UNSAFE_style={{ fontSize: '10px', color: 'var(--spectrum-global-color-gray-600)' }}>07/06</Text>
                                <Text UNSAFE_style={{ fontSize: '10px', color: 'var(--spectrum-global-color-gray-600)' }}>07/08</Text>
                            </Flex>
                        </View>
                    </View>
                    <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)', textAlign: 'center', marginTop: '10px' }}>
                        Showing memory consumption over {timeRange}
                    </Text>
                </View>

                <View
                    backgroundColor="white"
                    borderWidth="thin"
                    borderColor="gray-300"
                    borderRadius="medium"
                    padding="size-300"
                >
                    <Heading level={3} marginBottom="size-200">Garbage Collection Analysis</Heading>
                    <View
                        height="size-3000"
                        backgroundColor="gray-50"
                        borderRadius="medium"
                        position="relative"
                        padding="size-200"
                        overflow="hidden"
                    >
                        {/* Chart container */}
                        <View height="100%" position="relative">
                            {/* Grid lines */}
                            <View position="absolute" width="100%" height="100%">
                                {[0, 25, 50, 75, 100].map((percent) => (
                                    <View
                                        key={percent}
                                        position="absolute"
                                        width="100%"
                                        height="1px"
                                        backgroundColor="gray-300"
                                        top={`${100 - percent}%`}
                                        UNSAFE_style={{ transform: 'translateY(-0.5px)' }}
                                    />
                                ))}
                            </View>

                            {/* GC frequency data points */}
                            <Flex height="100%" alignItems="end" justifyContent="space-between" gap="size-25">
                                {Array.from({ length: 20 }, (_, index) => {
                                    const baseFreq = 120 + Math.sin(index * 0.3) * 40;
                                    const randomVariation = Math.random() * 30 - 15;
                                    const gcFreq = Math.max(80, baseFreq + randomVariation);
                                    const height = (gcFreq / 200) * 100;
                                    return (
                                        <View
                                            key={index}
                                            backgroundColor="green-500"
                                            width="size-40"
                                            height={`${height}%`}
                                            borderRadius="small"
                                            UNSAFE_style={{
                                                transition: 'all 0.3s ease',
                                                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                                            }}
                                        />
                                    );
                                })}
                            </Flex>
                        </View>

                        {/* Y-axis labels for GC */}
                        <View
                            position="absolute"
                            left="size-negative-400"
                            top="0"
                            height="100%"
                            width="size-400"
                        >
                            <Flex direction="column" justifyContent="space-between" height="100%" alignItems="end" paddingEnd="size-100">
                                <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)', fontWeight: 500 }}>200</Text>
                                <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)', fontWeight: 500 }}>150</Text>
                                <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)', fontWeight: 500 }}>100</Text>
                                <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)', fontWeight: 500 }}>50</Text>
                                <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)', fontWeight: 500 }}>0</Text>
                            </Flex>
                        </View>
                    </View>
                    <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)', textAlign: 'center', marginTop: '10px' }}>
                        Memory cleanup patterns
                    </Text>
                </View>
            </Grid>

            {/* Memory by Test Suite */}
            <View
                backgroundColor="gray-50"
                borderWidth="thin"
                borderColor="gray-300"
                borderRadius="medium"
                padding="size-300"
            >
                <Flex justifyContent="space-between" alignItems="center" marginBottom="size-200">
                    <Heading level={3}>Memory Usage by Test Suite</Heading>
                    <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                        {filteredSuites.length} suites shown
                    </Text>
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
                        <Grid columns="3fr 2fr 2fr 1fr 1fr" gap="size-200">
                            <Text><strong>Test Suite</strong></Text>
                            <Text><strong>Average Memory</strong></Text>
                            <Text><strong>Peak Memory</strong></Text>
                            <Text><strong>Tests</strong></Text>
                            <Text><strong>Status</strong></Text>
                        </Grid>
                    </View>

                    {filteredSuites.map((suite, index) => (
                        <View
                            key={suite.suiteName}
                            padding="size-150"
                            backgroundColor={index % 2 === 0 ? 'gray-50' : 'white'}
                            borderBottomWidth={index < filteredSuites.length - 1 ? 'thin' : undefined}
                            borderBottomColor="gray-200"
                        >
                            <Grid columns="3fr 2fr 2fr 1fr 1fr" gap="size-200" alignItems="center">
                                <Text UNSAFE_style={{ fontWeight: 500 }}>{suite.suiteName}</Text>
                                <Text>{formatMemory(suite.avgMemory)}</Text>
                                <Flex alignItems="center" gap="size-100">
                                    <Text>{formatMemory(suite.peakMemory)}</Text>
                                    {suite.peakMemory > 800 * 1024 * 1024 && (
                                        <Alert size="S" UNSAFE_style={{ color: 'var(--spectrum-global-color-orange-600)' }} />
                                    )}
                                </Flex>
                                <Text>{suite.testCount}</Text>
                                <StatusLight variant={suite.status === 'warning' ? 'negative' : 'positive'}>
                                    {suite.status === 'warning' ? 'High' : 'Normal'}
                                </StatusLight>
                            </Grid>
                        </View>
                    ))}
                </View>
            </View>

            {/* Memory Optimization Recommendations */}
            <View
                backgroundColor="blue-100"
                borderWidth="thin"
                borderColor="blue-300"
                borderRadius="medium"
                padding="size-300"
            >
                <Heading level={3} marginBottom="size-200">🤖 Adobe AI Recommendations</Heading>
                <Flex direction="column" gap="size-150">
                    <Text><strong>• High Memory Usage Detected:</strong> Express Editor Core suite is using 40% more memory than baseline. Consider optimizing canvas operations.</Text>
                    <Text><strong>• Memory Leak Alert:</strong> Template Gallery tests show increasing memory consumption over time. Review image loading patterns.</Text>
                    <Text><strong>• GC Optimization:</strong> Frequent garbage collection in Asset Upload tests suggests too many temporary objects. Implement object pooling.</Text>
                    <Text><strong>• Device Impact:</strong> iPad Pro tests use 2x more memory than iPhone tests. Consider device-specific optimizations.</Text>
                </Flex>
            </View>
        </Flex>
    );
}; 