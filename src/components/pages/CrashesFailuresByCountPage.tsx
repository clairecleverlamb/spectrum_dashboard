import React, { useState, useEffect } from 'react';
import {
    Grid,
    View,
    Flex,
    Heading,
    Text,
    ActionButton,
    ButtonGroup,
    Well,
    Badge,
    StatusLight,
    ProgressBar,
    TableView,
    TableHeader,
    TableBody,
    Column,
    Row,
    Cell,
    SearchField,
    Picker,
    Item,
    Tabs,
    TabList,
    TabPanels
} from '@adobe/react-spectrum';
import Refresh from '@spectrum-icons/workflow/Refresh';
import DataDownload from '@spectrum-icons/workflow/DataDownload';
import Settings from '@spectrum-icons/workflow/Settings';
import GraphBarVertical from '@spectrum-icons/workflow/GraphBarVertical';
import TrendInspect from '@spectrum-icons/workflow/TrendInspect';

// Generate mock failure data
const generateFailureData = () => {
    const errorTypes = [
        'Memory Leak', 'Null Pointer Exception', 'Network Timeout', 'UI Rendering Error',
        'Database Connection', 'API Response Error', 'File System Error', 'Authentication Failure',
        'Resource Not Found', 'Validation Error', 'Configuration Error', 'Performance Degradation'
    ];

    const frequencies = ['Daily', 'Weekly', 'Monthly', 'Intermittent'];
    const severities = ['Critical', 'High', 'Medium', 'Low'];

    return errorTypes.map((errorType, index) => ({
        id: index + 1,
        errorType,
        frequency: frequencies[Math.floor(Math.random() * frequencies.length)],
        severity: severities[Math.floor(Math.random() * severities.length)],
        occurrences: Math.floor(Math.random() * 1000) + 10,
        affectedUsers: Math.floor(Math.random() * 5000) + 100,
        firstSeen: new Date(Date.now() - Math.random() * 86400000 * 30).toISOString(),
        lastSeen: new Date(Date.now() - Math.random() * 86400000 * 7).toISOString(),
        trend: Math.random() > 0.5 ? 'increasing' : 'decreasing',
        resolution: Math.random() > 0.3 ? 'resolved' : 'pending'
    }));
};

// Bar chart component for failure counts
const FailureCountChart: React.FC<{
    data: Array<{ category: string; count: number; severity: string }>;
    title: string;
    height?: number;
}> = ({ data, title, height = 400 }) => {
    if (!data.length) return null;

    const maxCount = Math.max(...data.map(d => d.count));
    const chartWidth = 700;
    const chartHeight = height - 120;
    const padding = 60;
    const barWidth = (chartWidth - 2 * padding) / data.length - 10;

    const getSeverityColor = (severity: string) => {
        switch (severity.toLowerCase()) {
            case 'critical': return '#dc2626';
            case 'high': return '#ea580c';
            case 'medium': return '#ca8a04';
            case 'low': return '#16a34a';
            default: return '#6b7280';
        }
    };

    return (
        <View
            height={`${height}px`}
            UNSAFE_style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                borderRadius: '12px',
                border: '1px solid #e1e5e9',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            <Flex direction="column" height="100%">
                <View padding="size-200">
                    <Text UNSAFE_style={{
                        fontSize: '16px',
                        fontWeight: 600,
                        color: '#2c3e50',
                        fontFamily: 'adobe-clean, source-sans-pro, system-ui'
                    }}>
                        {title}
                    </Text>
                </View>

                <View flex="1" position="relative">
                    <svg
                        width="100%"
                        height="100%"
                        viewBox={`0 0 ${chartWidth} ${chartHeight + 40}`}
                        style={{ position: 'absolute', top: 0, left: 0 }}
                    >
                        {/* Grid lines */}
                        {[0, 0.25, 0.5, 0.75, 1].map((ratio) => (
                            <line
                                key={ratio}
                                x1={padding}
                                y1={padding + ratio * chartHeight}
                                x2={chartWidth - padding}
                                y2={padding + ratio * chartHeight}
                                stroke="#e1e5e9"
                                strokeWidth="1"
                                opacity="0.6"
                            />
                        ))}

                        {/* Bars */}
                        {data.map((item, index) => {
                            const barHeight = (item.count / maxCount) * chartHeight;
                            const x = padding + index * (barWidth + 10);
                            const y = padding + chartHeight - barHeight;

                            return (
                                <g key={index}>
                                    <rect
                                        x={x}
                                        y={y}
                                        width={barWidth}
                                        height={barHeight}
                                        fill={getSeverityColor(item.severity)}
                                        style={{
                                            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
                                            transition: 'all 0.2s ease'
                                        }}
                                    />
                                    <text
                                        x={x + barWidth / 2}
                                        y={padding + chartHeight + 15}
                                        textAnchor="middle"
                                        fontSize="10"
                                        fill="#6c757d"
                                        fontFamily="adobe-clean, source-sans-pro, system-ui"
                                    >
                                        {item.category.length > 8 ?
                                            item.category.substring(0, 8) + '...' :
                                            item.category
                                        }
                                    </text>
                                    <text
                                        x={x + barWidth / 2}
                                        y={y - 5}
                                        textAnchor="middle"
                                        fontSize="11"
                                        fill="#2c3e50"
                                        fontWeight="500"
                                        fontFamily="adobe-clean, source-sans-pro, system-ui"
                                    >
                                        {item.count}
                                    </text>
                                </g>
                            );
                        })}

                        {/* Y-axis labels */}
                        {[0, maxCount * 0.25, maxCount * 0.5, maxCount * 0.75, maxCount].map((value, index) => (
                            <text
                                key={value}
                                x={padding - 10}
                                y={padding + (1 - index * 0.25) * chartHeight + 5}
                                textAnchor="end"
                                fontSize="12"
                                fill="#6c757d"
                                fontFamily="adobe-clean, source-sans-pro, system-ui"
                            >
                                {Math.round(value)}
                            </text>
                        ))}
                    </svg>
                </View>
            </Flex>
        </View>
    );
};

// Metric card component
const MetricCard: React.FC<{
    title: string;
    value: string;
    change: string;
    variant: 'positive' | 'negative' | 'neutral';
    icon?: React.ReactNode;
}> = ({ title, value, change, variant, icon }) => {
    const getVariantColor = () => {
        switch (variant) {
            case 'positive': return 'positive';
            case 'negative': return 'negative';
            default: return 'info';
        }
    };

    return (
        <Well
            UNSAFE_style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                border: '1px solid #e1e5e9',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04), 0 1px 3px rgba(0,0,0,0.08)',
                transition: 'all 0.2s ease'
            }}
        >
            <Flex direction="column" gap="size-150">
                <Flex justifyContent="space-between" alignItems="center">
                    <Text UNSAFE_style={{
                        fontSize: '13px',
                        color: '#6c757d',
                        fontWeight: 500,
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                    }}>
                        {title}
                    </Text>
                    {icon && (
                        <View UNSAFE_style={{ color: '#6c757d' }}>
                            {icon}
                        </View>
                    )}
                </Flex>
                <Text UNSAFE_style={{
                    fontSize: '28px',
                    fontWeight: 600,
                    color: '#2c3e50',
                    lineHeight: '1.2',
                    fontFamily: 'adobe-clean, source-sans-pro, system-ui'
                }}>
                    {value}
                </Text>
                <StatusLight variant={getVariantColor()}>
                    <Text UNSAFE_style={{ fontSize: '12px', fontWeight: 500 }}>{change}</Text>
                </StatusLight>
            </Flex>
        </Well>
    );
};

export const CrashesFailuresByCountPage: React.FC = () => {
    const [failureData, setFailureData] = useState(generateFailureData());
    const [isLoading, setIsLoading] = useState(false);
    const [searchText, setSearchText] = useState('');
    const [selectedPeriod, setSelectedPeriod] = useState('7d');
    const [selectedTab, setSelectedTab] = useState('overview');

    const handleRefresh = () => {
        setIsLoading(true);
        setTimeout(() => {
            setFailureData(generateFailureData());
            setIsLoading(false);
        }, 1000);
    };

    const filteredData = failureData.filter(item =>
        item.errorType.toLowerCase().includes(searchText.toLowerCase()) ||
        item.severity.toLowerCase().includes(searchText.toLowerCase())
    );

    // Aggregate data for charts
    const severityCount = failureData.reduce((acc, item) => {
        acc[item.severity] = (acc[item.severity] || 0) + item.occurrences;
        return acc;
    }, {} as Record<string, number>);

    const frequencyCount = failureData.reduce((acc, item) => {
        acc[item.frequency] = (acc[item.frequency] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const chartData = Object.entries(severityCount).map(([severity, count]) => ({
        category: severity,
        count,
        severity
    }));

    const frequencyChartData = Object.entries(frequencyCount).map(([frequency, count]) => ({
        category: frequency,
        count,
        severity: 'medium' // Default color for frequency chart
    }));

    const totalFailures = failureData.reduce((sum, item) => sum + item.occurrences, 0);
    const criticalFailures = failureData.filter(item => item.severity === 'Critical').length;
    const affectedUsers = failureData.reduce((sum, item) => sum + item.affectedUsers, 0);
    const avgResolutionTime = '2.3 days'; // Mock data

    return (
        <View padding="size-400" backgroundColor="gray-50" minHeight="100vh">
            {/* Header */}
            <Flex justifyContent="space-between" alignItems="center" marginBottom="size-400">
                <Heading level={2} UNSAFE_style={{
                    color: '#2c3e50',
                    fontWeight: 600,
                    fontSize: '32px',
                    fontFamily: 'adobe-clean, source-sans-pro, system-ui'
                }}>
                    Crashes/Failures by Count
                </Heading>

                <ButtonGroup>
                    <ActionButton onPress={handleRefresh} isQuiet>
                        <Refresh />
                        <Text>Refresh</Text>
                    </ActionButton>
                    <ActionButton isQuiet>
                        <DataDownload />
                        <Text>Export</Text>
                    </ActionButton>
                    <ActionButton isQuiet>
                        <Settings />
                        <Text>Settings</Text>
                    </ActionButton>
                </ButtonGroup>
            </Flex>

            <Text UNSAFE_style={{
                color: '#6c757d',
                fontSize: '16px',
                lineHeight: '1.6',
                marginBottom: '32px'
            }}>
                Statistical analysis of crashes and failures grouped by frequency, patterns, and impact severity.
            </Text>

            {/* Key Metrics */}
            <Grid columns="repeat(auto-fit, minmax(280px, 1fr))" gap="size-300" marginBottom="size-400">
                <MetricCard
                    title="Total Failures"
                    value={totalFailures.toLocaleString()}
                    change="-15.2% from last week"
                    variant="positive"
                    icon={<GraphBarVertical size="S" />}
                />
                <MetricCard
                    title="Critical Issues"
                    value={criticalFailures.toString()}
                    change={criticalFailures > 2 ? "Needs attention" : "Under control"}
                    variant={criticalFailures > 2 ? 'negative' : 'positive'}
                />
                <MetricCard
                    title="Affected Users"
                    value={affectedUsers.toLocaleString()}
                    change="+8.7% from last week"
                    variant="negative"
                />
                <MetricCard
                    title="Avg Resolution Time"
                    value={avgResolutionTime}
                    change="-0.5 days improvement"
                    variant="positive"
                    icon={<TrendInspect size="S" />}
                />
            </Grid>

            {/* Tabbed Interface */}
            <Tabs selectedKey={selectedTab} onSelectionChange={setSelectedTab}>
                <TabList>
                    <Item key="overview">Overview</Item>
                    <Item key="severity">By Severity</Item>
                    <Item key="frequency">By Frequency</Item>
                    <Item key="details">Detailed Analysis</Item>
                </TabList>
                <TabPanels>
                    <Item key="overview">
                        <Grid columns="1fr 1fr" gap="size-300" marginBottom="size-400">
                            <FailureCountChart
                                data={chartData}
                                title="Failures by Severity"
                                height={400}
                            />
                            <FailureCountChart
                                data={frequencyChartData}
                                title="Failure Frequency Distribution"
                                height={400}
                            />
                        </Grid>
                    </Item>

                    <Item key="severity">
                        <Well UNSAFE_style={{
                            background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                            border: '1px solid #e1e5e9',
                            borderRadius: '12px',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                            marginBottom: '24px'
                        }}>
                            <Flex direction="column" gap="size-300">
                                <Heading level={3}>Severity Breakdown</Heading>
                                <Grid columns="repeat(auto-fit, minmax(200px, 1fr))" gap="size-200">
                                    {Object.entries(severityCount).map(([severity, count]) => (
                                        <View key={severity}
                                            padding="size-200"
                                            UNSAFE_style={{
                                                background: '#f8f9fa',
                                                borderRadius: '8px',
                                                border: '1px solid #e9ecef'
                                            }}
                                        >
                                            <Flex direction="column" gap="size-100">
                                                <Badge variant={
                                                    severity === 'Critical' ? 'negative' :
                                                        severity === 'High' ? 'yellow' :
                                                            severity === 'Medium' ? 'info' : 'positive'
                                                }>
                                                    {severity}
                                                </Badge>
                                                <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>
                                                    {count.toLocaleString()}
                                                </Text>
                                                <Text UNSAFE_style={{ fontSize: '12px', color: '#6c757d' }}>
                                                    {((count / totalFailures) * 100).toFixed(1)}% of total
                                                </Text>
                                            </Flex>
                                        </View>
                                    ))}
                                </Grid>
                            </Flex>
                        </Well>
                    </Item>

                    <Item key="frequency">
                        <FailureCountChart
                            data={frequencyChartData}
                            title="Detailed Frequency Analysis"
                            height={500}
                        />
                    </Item>

                    <Item key="details">
                        <Well UNSAFE_style={{
                            background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                            border: '1px solid #e1e5e9',
                            borderRadius: '12px',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                        }}>
                            <Flex direction="column" gap="size-200">
                                <Flex justifyContent="space-between" alignItems="center">
                                    <Heading level={3}>Detailed Failure Analysis</Heading>
                                    <Flex gap="size-200">
                                        <SearchField
                                            label="Search"
                                            value={searchText}
                                            onChange={setSearchText}
                                            width="size-2400"
                                        />
                                        <Picker
                                            label="Time Period"
                                            selectedKey={selectedPeriod}
                                            onSelectionChange={(key) => setSelectedPeriod(key as string)}
                                            width="size-1600"
                                        >
                                            <Item key="24h">Last 24 Hours</Item>
                                            <Item key="7d">Last 7 Days</Item>
                                            <Item key="30d">Last 30 Days</Item>
                                        </Picker>
                                    </Flex>
                                </Flex>

                                {isLoading ? (
                                    <Flex justifyContent="center" alignItems="center" height="300px">
                                        <ProgressBar isIndeterminate aria-label="Loading failure data" />
                                    </Flex>
                                ) : (
                                    <TableView aria-label="Failure analysis data">
                                        <TableHeader>
                                            <Column key="errorType">Error Type</Column>
                                            <Column key="severity">Severity</Column>
                                            <Column key="occurrences">Occurrences</Column>
                                            <Column key="frequency">Frequency</Column>
                                            <Column key="affectedUsers">Affected Users</Column>
                                            <Column key="trend">Trend</Column>
                                            <Column key="resolution">Status</Column>
                                            <Column key="lastSeen">Last Seen</Column>
                                        </TableHeader>
                                        <TableBody>
                                            {filteredData.map((item) => (
                                                <Row key={item.id}>
                                                    <Cell>{item.errorType}</Cell>
                                                    <Cell>
                                                        <Badge variant={
                                                            item.severity === 'Critical' ? 'negative' :
                                                                item.severity === 'High' ? 'yellow' :
                                                                    item.severity === 'Medium' ? 'info' : 'positive'
                                                        }>
                                                            {item.severity}
                                                        </Badge>
                                                    </Cell>
                                                    <Cell>{item.occurrences.toLocaleString()}</Cell>
                                                    <Cell>{item.frequency}</Cell>
                                                    <Cell>{item.affectedUsers.toLocaleString()}</Cell>
                                                    <Cell>
                                                        <StatusLight variant={item.trend === 'increasing' ? 'negative' : 'positive'}>
                                                            <Text>{item.trend}</Text>
                                                        </StatusLight>
                                                    </Cell>
                                                    <Cell>
                                                        <Badge variant={item.resolution === 'resolved' ? 'positive' : 'neutral'}>
                                                            {item.resolution}
                                                        </Badge>
                                                    </Cell>
                                                    <Cell>{new Date(item.lastSeen).toLocaleString()}</Cell>
                                                </Row>
                                            ))}
                                        </TableBody>
                                    </TableView>
                                )}
                            </Flex>
                        </Well>
                    </Item>
                </TabPanels>
            </Tabs>
        </View>
    );
}; 