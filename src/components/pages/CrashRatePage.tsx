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
    Meter,
    TableView,
    TableHeader,
    TableBody,
    Column,
    Row,
    Cell,
    SearchField,
    Picker,
    Item
} from '@adobe/react-spectrum';
import Refresh from '@spectrum-icons/workflow/Refresh';
import DataDownload from '@spectrum-icons/workflow/DataDownload';
import Settings from '@spectrum-icons/workflow/Settings';
import Alert from '@spectrum-icons/workflow/Alert';

// Mock data for crash rates
const generateCrashData = () => {
    const apps = ['Adobe Express', 'Creative Cloud', 'Photoshop Mobile', 'Illustrator Mobile', 'Premiere Rush'];
    const devices = ['iPhone 15 Pro', 'iPhone 14', 'Samsung Galaxy S24', 'Google Pixel 8', 'iPad Pro'];

    return apps.map((app, index) => ({
        id: index + 1,
        app,
        device: devices[index % devices.length],
        crashRate: Math.random() * 0.1, // 0-10% crash rate
        sessions: Math.floor(Math.random() * 100000) + 10000,
        crashes: Math.floor(Math.random() * 500) + 10,
        lastUpdate: new Date(Date.now() - Math.random() * 86400000 * 7).toISOString(),
        status: Math.random() > 0.7 ? 'critical' : Math.random() > 0.4 ? 'warning' : 'healthy'
    }));
};

// Chart component for crash rate trends
const CrashRateChart: React.FC<{
    data: Array<{ timestamp: number; value: number; category: string }>;
    title: string;
    height?: number;
}> = ({ data, title, height = 300 }) => {
    const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

    if (!data.length) return null;

    const maxValue = Math.max(...data.map(d => d.value));
    const minValue = Math.min(...data.map(d => d.value));
    const range = maxValue - minValue || 1;
    const chartWidth = 600;
    const chartHeight = height - 80;
    const padding = 40;

    const points = data.map((point, index) => {
        const x = padding + (index / (data.length - 1)) * (chartWidth - 2 * padding);
        const y = padding + (1 - (point.value - minValue) / range) * (chartHeight - 2 * padding);
        return { x, y, ...point };
    });

    const pathD = `M ${points.map(p => `${p.x},${p.y}`).join(' L ')}`;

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
                        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                        style={{ position: 'absolute', top: 0, left: 0 }}
                    >
                        {/* Grid lines */}
                        {[0, 0.25, 0.5, 0.75, 1].map((ratio) => (
                            <line
                                key={ratio}
                                x1={padding}
                                y1={padding + ratio * (chartHeight - 2 * padding)}
                                x2={chartWidth - padding}
                                y2={padding + ratio * (chartHeight - 2 * padding)}
                                stroke="#e1e5e9"
                                strokeWidth="1"
                                opacity="0.6"
                            />
                        ))}

                        {/* Chart path */}
                        <path
                            d={pathD}
                            fill="none"
                            stroke="#dc2626"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            style={{ filter: 'drop-shadow(0 2px 4px rgba(220, 38, 38, 0.2))' }}
                        />

                        {/* Data points */}
                        {points.map((point, index) => (
                            <circle
                                key={index}
                                cx={point.x}
                                cy={point.y}
                                r={hoveredPoint === index ? 6 : 4}
                                fill="#dc2626"
                                stroke="#ffffff"
                                strokeWidth="2"
                                style={{
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease',
                                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
                                }}
                                onMouseEnter={() => setHoveredPoint(index)}
                                onMouseLeave={() => setHoveredPoint(null)}
                            />
                        ))}

                        {/* Y-axis labels */}
                        {[minValue, (minValue + maxValue) / 2, maxValue].map((value, index) => (
                            <text
                                key={value}
                                x={padding - 10}
                                y={padding + index * (chartHeight - 2 * padding) / 2 + 5}
                                textAnchor="end"
                                fontSize="12"
                                fill="#6c757d"
                                fontFamily="adobe-clean, source-sans-pro, system-ui"
                            >
                                {(value * 100).toFixed(1)}%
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

export const CrashRatePage: React.FC = () => {
    const [crashData, setCrashData] = useState(generateCrashData());
    const [isLoading, setIsLoading] = useState(false);
    const [searchText, setSearchText] = useState('');
    const [selectedPeriod, setSelectedPeriod] = useState('7d');

    // Generate chart data
    const chartData = Array.from({ length: 24 }, (_, i) => ({
        timestamp: Date.now() - (23 - i) * 3600000,
        value: Math.random() * 0.05 + 0.01, // 1-6% crash rate
        category: 'crash-rate'
    }));

    const handleRefresh = () => {
        setIsLoading(true);
        setTimeout(() => {
            setCrashData(generateCrashData());
            setIsLoading(false);
        }, 1000);
    };

    const filteredData = crashData.filter(item =>
        item.app.toLowerCase().includes(searchText.toLowerCase()) ||
        item.device.toLowerCase().includes(searchText.toLowerCase())
    );

    const avgCrashRate = crashData.reduce((sum, item) => sum + item.crashRate, 0) / crashData.length;
    const totalSessions = crashData.reduce((sum, item) => sum + item.sessions, 0);
    const totalCrashes = crashData.reduce((sum, item) => sum + item.crashes, 0);
    const criticalApps = crashData.filter(item => item.status === 'critical').length;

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
                    Crash Rate Analysis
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

            {/* Key Metrics */}
            <Grid columns="repeat(auto-fit, minmax(280px, 1fr))" gap="size-300" marginBottom="size-400">
                <MetricCard
                    title="Average Crash Rate"
                    value={`${(avgCrashRate * 100).toFixed(2)}%`}
                    change={`${avgCrashRate < 0.03 ? '▼' : '▲'} ${Math.abs(avgCrashRate - 0.025) * 100 > 0 ? 'vs last week' : 'stable'}`}
                    variant={avgCrashRate < 0.03 ? 'positive' : 'negative'}
                    icon={<Alert size="S" />}
                />
                <MetricCard
                    title="Total Sessions"
                    value={totalSessions.toLocaleString()}
                    change="+12.5% from last week"
                    variant="positive"
                />
                <MetricCard
                    title="Total Crashes"
                    value={totalCrashes.toLocaleString()}
                    change="-8.2% from last week"
                    variant="positive"
                />
                <MetricCard
                    title="Critical Apps"
                    value={criticalApps.toString()}
                    change={criticalApps === 0 ? "All stable" : "Needs attention"}
                    variant={criticalApps === 0 ? 'positive' : 'negative'}
                />
            </Grid>

            {/* Chart and Controls */}
            <Grid columns="2fr 1fr" gap="size-300" marginBottom="size-400">
                <CrashRateChart
                    data={chartData}
                    title="Crash Rate Trend (24 Hours)"
                    height={400}
                />

                <Well UNSAFE_style={{
                    background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                    border: '1px solid #e1e5e9',
                    borderRadius: '12px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                }}>
                    <Flex direction="column" gap="size-200">
                        <Heading level={4} UNSAFE_style={{
                            color: '#2c3e50',
                            fontWeight: 600,
                            fontFamily: 'adobe-clean, source-sans-pro, system-ui'
                        }}>
                            Controls
                        </Heading>

                        <Picker
                            label="Time Period"
                            selectedKey={selectedPeriod}
                            onSelectionChange={(key) => setSelectedPeriod(key as string)}
                        >
                            <Item key="1h">Last Hour</Item>
                            <Item key="24h">Last 24 Hours</Item>
                            <Item key="7d">Last 7 Days</Item>
                            <Item key="30d">Last 30 Days</Item>
                        </Picker>

                        <SearchField
                            label="Search Apps/Devices"
                            value={searchText}
                            onChange={setSearchText}
                        />

                        <View>
                            <Text UNSAFE_style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px' }}>
                                App Health Distribution
                            </Text>
                            <Flex direction="column" gap="size-100">
                                <Flex justifyContent="space-between">
                                    <Text UNSAFE_style={{ fontSize: '12px' }}>Healthy</Text>
                                    <Badge variant="positive">
                                        {crashData.filter(item => item.status === 'healthy').length}
                                    </Badge>
                                </Flex>
                                <Flex justifyContent="space-between">
                                    <Text UNSAFE_style={{ fontSize: '12px' }}>Warning</Text>
                                    <Badge variant="yellow">
                                        {crashData.filter(item => item.status === 'warning').length}
                                    </Badge>
                                </Flex>
                                <Flex justifyContent="space-between">
                                    <Text UNSAFE_style={{ fontSize: '12px' }}>Critical</Text>
                                    <Badge variant="negative">
                                        {criticalApps}
                                    </Badge>
                                </Flex>
                            </Flex>
                        </View>
                    </Flex>
                </Well>
            </Grid>

            {/* Detailed Data Table */}
            <Well UNSAFE_style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                border: '1px solid #e1e5e9',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
            }}>
                <Flex direction="column" gap="size-200">
                    <Heading level={3} UNSAFE_style={{
                        color: '#2c3e50',
                        fontWeight: 600,
                        fontFamily: 'adobe-clean, source-sans-pro, system-ui'
                    }}>
                        Crash Rate by App & Device
                    </Heading>

                    {isLoading ? (
                        <Flex justifyContent="center" alignItems="center" height="200px">
                            <ProgressBar isIndeterminate aria-label="Loading crash data" />
                        </Flex>
                    ) : (
                        <TableView aria-label="Crash rate data">
                            <TableHeader>
                                <Column key="app">App</Column>
                                <Column key="device">Device</Column>
                                <Column key="crashRate">Crash Rate</Column>
                                <Column key="sessions">Sessions</Column>
                                <Column key="crashes">Crashes</Column>
                                <Column key="status">Status</Column>
                                <Column key="lastUpdate">Last Update</Column>
                            </TableHeader>
                            <TableBody>
                                {filteredData.map((item) => (
                                    <Row key={item.id}>
                                        <Cell>{item.app}</Cell>
                                        <Cell>{item.device}</Cell>
                                        <Cell>
                                            <Flex alignItems="center" gap="size-100">
                                                <Text>{(item.crashRate * 100).toFixed(2)}%</Text>
                                                <Meter
                                                    value={item.crashRate * 100}
                                                    variant={item.crashRate < 3 ? 'positive' : item.crashRate < 5 ? 'warning' : 'critical'}
                                                    size="S"
                                                    showValueLabel={false}
                                                    width="size-800"
                                                />
                                            </Flex>
                                        </Cell>
                                        <Cell>{item.sessions.toLocaleString()}</Cell>
                                        <Cell>{item.crashes.toLocaleString()}</Cell>
                                        <Cell>
                                            <Badge variant={
                                                item.status === 'healthy' ? 'positive' :
                                                    item.status === 'warning' ? 'yellow' : 'negative'
                                            }>
                                                {item.status}
                                            </Badge>
                                        </Cell>
                                        <Cell>{new Date(item.lastUpdate).toLocaleString()}</Cell>
                                    </Row>
                                ))}
                            </TableBody>
                        </TableView>
                    )}
                </Flex>
            </Well>
        </View>
    );
}; 