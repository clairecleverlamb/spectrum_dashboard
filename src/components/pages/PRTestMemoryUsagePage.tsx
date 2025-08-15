import React, { useState } from 'react';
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
    Meter
} from '@adobe/react-spectrum';
import Refresh from '@spectrum-icons/workflow/Refresh';
import DataDownload from '@spectrum-icons/workflow/DataDownload';
import Settings from '@spectrum-icons/workflow/Settings';
import UserActivity from '@spectrum-icons/workflow/UserActivity';
import TrendInspect from '@spectrum-icons/workflow/TrendInspect';

// Generate mock PR memory usage data
const generatePRMemoryData = () => {
    const prTitles = [
        'Feature: Add user authentication', 'Fix: Memory leak in image processing',
        'Update: Optimize database queries', 'Feature: Implement caching layer',
        'Fix: Resolve memory allocation issues', 'Feature: Add real-time notifications',
        'Update: Improve API performance', 'Fix: Handle null pointer exceptions',
        'Feature: User profile management', 'Update: Enhance search functionality'
    ];

    const authors = ['alice.chen', 'bob.smith', 'carol.johnson', 'david.wilson', 'eva.martinez'];
    const statuses = ['Running', 'Completed', 'Failed', 'Queued'];

    return Array.from({ length: 20 }, (_, index) => ({
        id: index + 1,
        prNumber: `#${1000 + index}`,
        title: prTitles[index % prTitles.length],
        author: authors[index % authors.length],
        branch: `feature/pr-${index + 1}`,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        memoryUsage: Math.floor(Math.random() * 2000) + 500, // 500MB - 2.5GB
        peakMemory: Math.floor(Math.random() * 3000) + 1000, // 1GB - 4GB
        avgMemory: Math.floor(Math.random() * 1500) + 400,
        memoryEfficiency: Math.random() * 40 + 60, // 60-100%
        testDuration: Math.floor(Math.random() * 1800) + 300, // 5-35 minutes
        testsRun: Math.floor(Math.random() * 150) + 20,
        memoryLeaks: Math.floor(Math.random() * 5),
        timestamp: new Date(Date.now() - Math.random() * 86400000 * 7).toISOString(),
        recommendations: [
            'Optimize image loading', 'Implement lazy loading', 'Review memory allocations',
            'Use memory pooling', 'Reduce object creation', 'Implement garbage collection tuning'
        ][index % 6]
    }));
};

// Memory trend chart component
const MemoryTrendChart: React.FC<{
    data: Array<{ timestamp: number; memory: number; peak: number }>;
    title: string;
    height?: number;
}> = ({ data, title, height = 300 }) => {
    if (!data.length) return null;

    const maxMemory = Math.max(...data.map(d => Math.max(d.memory, d.peak)));
    const chartWidth = 600;
    const chartHeight = height - 80;
    const padding = 40;

    const points = data.map((point, index) => {
        const x = padding + (index / (data.length - 1)) * (chartWidth - 2 * padding);
        const memoryY = padding + (1 - point.memory / maxMemory) * (chartHeight - 2 * padding);
        const peakY = padding + (1 - point.peak / maxMemory) * (chartHeight - 2 * padding);
        return { x, memoryY, peakY, ...point };
    });

    const memoryPath = `M ${points.map(p => `${p.x},${p.memoryY}`).join(' L ')}`;
    const peakPath = `M ${points.map(p => `${p.x},${p.peakY}`).join(' L ')}`;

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

                        {/* Memory usage area */}
                        <defs>
                            <linearGradient id="memoryGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.1" />
                            </linearGradient>
                            <linearGradient id="peakGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.3" />
                                <stop offset="100%" stopColor="#ef4444" stopOpacity="0.1" />
                            </linearGradient>
                        </defs>

                        {/* Peak memory path */}
                        <path
                            d={peakPath}
                            fill="none"
                            stroke="#ef4444"
                            strokeWidth="2"
                            strokeDasharray="4,4"
                        />

                        {/* Average memory path */}
                        <path
                            d={memoryPath}
                            fill="none"
                            stroke="#3b82f6"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />

                        {/* Data points */}
                        {points.map((point, index) => (
                            <g key={index}>
                                <circle
                                    cx={point.x}
                                    cy={point.memoryY}
                                    r="4"
                                    fill="#3b82f6"
                                    stroke="#ffffff"
                                    strokeWidth="2"
                                />
                                <circle
                                    cx={point.x}
                                    cy={point.peakY}
                                    r="3"
                                    fill="#ef4444"
                                    stroke="#ffffff"
                                    strokeWidth="2"
                                />
                            </g>
                        ))}

                        {/* Y-axis labels */}
                        {[0, maxMemory * 0.25, maxMemory * 0.5, maxMemory * 0.75, maxMemory].map((value, index) => (
                            <text
                                key={value}
                                x={padding - 10}
                                y={padding + (1 - index * 0.25) * (chartHeight - 2 * padding) + 5}
                                textAnchor="end"
                                fontSize="12"
                                fill="#6c757d"
                                fontFamily="adobe-clean, source-sans-pro, system-ui"
                            >
                                {(value / 1000).toFixed(1)}GB
                            </text>
                        ))}
                    </svg>
                </View>

                {/* Legend */}
                <View padding="size-200">
                    <Flex gap="size-200" justifyContent="center">
                        <Flex alignItems="center" gap="size-100">
                            <View UNSAFE_style={{
                                width: '12px',
                                height: '3px',
                                backgroundColor: '#3b82f6',
                                borderRadius: '2px'
                            }} />
                            <Text UNSAFE_style={{ fontSize: '12px' }}>Average Memory</Text>
                        </Flex>
                        <Flex alignItems="center" gap="size-100">
                            <View UNSAFE_style={{
                                width: '12px',
                                height: '3px',
                                backgroundColor: '#ef4444',
                                borderRadius: '2px',
                                border: '1px dashed #ef4444'
                            }} />
                            <Text UNSAFE_style={{ fontSize: '12px' }}>Peak Memory</Text>
                        </Flex>
                    </Flex>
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

export const PRTestMemoryUsagePage: React.FC = () => {
    const [memoryData, setMemoryData] = useState(generatePRMemoryData());
    const [isLoading, setIsLoading] = useState(false);
    const [searchText, setSearchText] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('all');

    const handleRefresh = () => {
        setIsLoading(true);
        setTimeout(() => {
            setMemoryData(generatePRMemoryData());
            setIsLoading(false);
        }, 1000);
    };

    const filteredData = memoryData.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(searchText.toLowerCase()) ||
            item.author.toLowerCase().includes(searchText.toLowerCase()) ||
            item.prNumber.toLowerCase().includes(searchText.toLowerCase());
        const matchesStatus = selectedStatus === 'all' || item.status === selectedStatus;
        return matchesSearch && matchesStatus;
    });

    // Generate chart data
    const chartData = Array.from({ length: 12 }, (_, i) => ({
        timestamp: Date.now() - (11 - i) * 3600000 * 2,
        memory: Math.random() * 1000 + 800,
        peak: Math.random() * 1500 + 1200
    }));

    const avgMemory = Math.round(memoryData.reduce((sum, item) => sum + item.avgMemory, 0) / memoryData.length);
    const peakMemory = Math.max(...memoryData.map(item => item.peakMemory));
    const avgEfficiency = Math.round(memoryData.reduce((sum, item) => sum + item.memoryEfficiency, 0) / memoryData.length);
    const totalLeaks = memoryData.reduce((sum, item) => sum + item.memoryLeaks, 0);

    const formatMemory = (mb: number) => {
        if (mb >= 1000) {
            return `${(mb / 1000).toFixed(1)}GB`;
        }
        return `${mb}MB`;
    };

    const formatDuration = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        return `${minutes}m`;
    };

    const getStatusVariant = (status: string) => {
        switch (status) {
            case 'Completed': return 'positive';
            case 'Running': return 'info';
            case 'Failed': return 'negative';
            case 'Queued': return 'neutral';
            default: return 'neutral';
        }
    };

    const getEfficiencyVariant = (efficiency: number) => {
        if (efficiency >= 85) return 'positive';
        if (efficiency >= 70) return 'yellow';
        return 'critical';
    };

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
                    PR Test Memory Usage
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
                Memory usage analysis for pull request validation tests with trend analysis and optimization recommendations.
            </Text>

            {/* Key Metrics */}
            <Grid columns="repeat(auto-fit, minmax(280px, 1fr))" gap="size-300" marginBottom="size-400">
                <MetricCard
                    title="Avg Memory Usage"
                    value={formatMemory(avgMemory)}
                    change="-120MB from last week"
                    variant="positive"
                    icon={<MemoryIcon size="S" />}
                />
                <MetricCard
                    title="Peak Memory"
                    value={formatMemory(peakMemory)}
                    change="+200MB increase"
                    variant="negative"
                    icon={<TrendInspect size="S" />}
                />
                <MetricCard
                    title="Memory Efficiency"
                    value={`${avgEfficiency}%`}
                    change="+5% improvement"
                    variant="positive"
                />
                <MetricCard
                    title="Memory Leaks"
                    value={totalLeaks.toString()}
                    change={totalLeaks < 10 ? 'Under control' : 'Needs attention'}
                    variant={totalLeaks < 10 ? 'positive' : 'negative'}
                    icon={<UserActivity size="S" />}
                />
            </Grid>

            {/* Memory Trend Chart */}
            <Grid columns="2fr 1fr" gap="size-300" marginBottom="size-400">
                <MemoryTrendChart
                    data={chartData}
                    title="Memory Usage Trend (24 Hours)"
                    height={400}
                />

                <Well UNSAFE_style={{
                    background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                    border: '1px solid #e1e5e9',
                    borderRadius: '12px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                }}>
                    <Flex direction="column" gap="size-200">
                        <Heading level={4}>Memory Insights</Heading>
                        <View>
                            <Text UNSAFE_style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px' }}>
                                Top Memory Consumers
                            </Text>
                            <Flex direction="column" gap="size-100">
                                {memoryData
                                    .sort((a, b) => b.memoryUsage - a.memoryUsage)
                                    .slice(0, 5)
                                    .map((item, index) => (
                                        <Flex key={item.id} justifyContent="space-between" alignItems="center">
                                            <Text UNSAFE_style={{ fontSize: '12px' }}>
                                                {item.prNumber}
                                            </Text>
                                            <Text UNSAFE_style={{ fontSize: '12px', fontWeight: 600 }}>
                                                {formatMemory(item.memoryUsage)}
                                            </Text>
                                        </Flex>
                                    ))}
                            </Flex>
                        </View>

                        <View>
                            <Text UNSAFE_style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px' }}>
                                Memory Efficiency Distribution
                            </Text>
                            <Flex direction="column" gap="size-100">
                                {['Excellent (>85%)', 'Good (70-85%)', 'Poor (<70%)'].map((range, index) => {
                                    const count = memoryData.filter(item => {
                                        if (index === 0) return item.memoryEfficiency > 85;
                                        if (index === 1) return item.memoryEfficiency >= 70 && item.memoryEfficiency <= 85;
                                        return item.memoryEfficiency < 70;
                                    }).length;

                                    return (
                                        <Flex key={range} justifyContent="space-between">
                                            <Text UNSAFE_style={{ fontSize: '12px' }}>{range}</Text>
                                            <Badge variant={index === 0 ? 'positive' : index === 1 ? 'yellow' : 'negative'}>
                                                {count}
                                            </Badge>
                                        </Flex>
                                    );
                                })}
                            </Flex>
                        </View>
                    </Flex>
                </Well>
            </Grid>

            {/* Filters */}
            <Well UNSAFE_style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                border: '1px solid #e1e5e9',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                marginBottom: '24px'
            }}>
                <Flex justifyContent="space-between" alignItems="end" gap="size-200">
                    <SearchField
                        label="Search PRs"
                        value={searchText}
                        onChange={setSearchText}
                        width="size-3600"
                    />
                    <Picker
                        label="Status"
                        selectedKey={selectedStatus}
                        onSelectionChange={(key) => setSelectedStatus(key as string)}
                        width="size-1600"
                    >
                        <Item key="all">All Statuses</Item>
                        <Item key="Running">Running</Item>
                        <Item key="Completed">Completed</Item>
                        <Item key="Failed">Failed</Item>
                        <Item key="Queued">Queued</Item>
                    </Picker>
                </Flex>
            </Well>

            {/* PR Memory Usage Table */}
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
                        PR Memory Analysis Details
                    </Heading>

                    {isLoading ? (
                        <Flex justifyContent="center" alignItems="center" height="400px">
                            <ProgressBar isIndeterminate aria-label="Loading memory data" />
                        </Flex>
                    ) : (
                        <TableView aria-label="PR memory usage data">
                            <TableHeader>
                                <Column key="pr">PR</Column>
                                <Column key="author">Author</Column>
                                <Column key="status">Status</Column>
                                <Column key="memory">Memory Usage</Column>
                                <Column key="peak">Peak Memory</Column>
                                <Column key="efficiency">Efficiency</Column>
                                <Column key="leaks">Leaks</Column>
                                <Column key="duration">Duration</Column>
                                <Column key="recommendations">Recommendations</Column>
                            </TableHeader>
                            <TableBody>
                                {filteredData.map((item) => (
                                    <Row key={item.id}>
                                        <Cell>
                                            <Flex direction="column" gap="size-50">
                                                <Text UNSAFE_style={{ fontWeight: 600, fontSize: '13px' }}>
                                                    {item.prNumber}
                                                </Text>
                                                <Text UNSAFE_style={{ fontSize: '11px', color: '#6c757d' }}>
                                                    {item.title.length > 30 ?
                                                        item.title.substring(0, 30) + '...' :
                                                        item.title
                                                    }
                                                </Text>
                                            </Flex>
                                        </Cell>
                                        <Cell>{item.author}</Cell>
                                        <Cell>
                                            <Badge variant={getStatusVariant(item.status) as any}>
                                                {item.status}
                                            </Badge>
                                        </Cell>
                                        <Cell>
                                            <Flex alignItems="center" gap="size-100">
                                                <Text>{formatMemory(item.memoryUsage)}</Text>
                                                <Meter
                                                    value={(item.memoryUsage / 2500) * 100}
                                                    variant={item.memoryUsage > 2000 ? 'critical' :
                                                        item.memoryUsage > 1500 ? 'warning' : 'positive'}
                                                    size="S"
                                                    showValueLabel={false}
                                                    width="size-600"
                                                />
                                            </Flex>
                                        </Cell>
                                        <Cell>
                                            <Text UNSAFE_style={{
                                                color: item.peakMemory > 2500 ? '#dc2626' : '#6c757d'
                                            }}>
                                                {formatMemory(item.peakMemory)}
                                            </Text>
                                        </Cell>
                                        <Cell>
                                            <Flex alignItems="center" gap="size-100">
                                                <Text>{item.memoryEfficiency.toFixed(1)}%</Text>
                                                <Meter
                                                    value={item.memoryEfficiency}
                                                    variant={getEfficiencyVariant(item.memoryEfficiency)}
                                                    size="S"
                                                    showValueLabel={false}
                                                    width="size-600"
                                                />
                                            </Flex>
                                        </Cell>
                                        <Cell>
                                            <Badge variant={item.memoryLeaks > 0 ? 'negative' : 'positive'}>
                                                {item.memoryLeaks}
                                            </Badge>
                                        </Cell>
                                        <Cell>{formatDuration(item.testDuration)}</Cell>
                                        <Cell>
                                            <Text UNSAFE_style={{ fontSize: '11px', color: '#6c757d' }}>
                                                {item.recommendations}
                                            </Text>
                                        </Cell>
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