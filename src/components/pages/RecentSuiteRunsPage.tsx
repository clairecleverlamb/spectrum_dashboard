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
import Clock from '@spectrum-icons/workflow/Clock';
import CheckmarkCircle from '@spectrum-icons/workflow/CheckmarkCircle';

// Generate mock suite run data
const generateSuiteRunData = () => {
    const suites = ['UI Tests', 'API Tests', 'Integration Tests', 'Performance Tests', 'Security Tests'];
    const environments = ['Production', 'Staging', 'Development'];
    const statuses = ['passed', 'failed', 'running', 'queued'];

    return Array.from({ length: 20 }, (_, index) => ({
        id: index + 1,
        suiteName: suites[index % suites.length],
        environment: environments[index % environments.length],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        startTime: new Date(Date.now() - Math.random() * 86400000 * 7).toISOString(),
        duration: Math.floor(Math.random() * 3600) + 120, // 2-62 minutes
        testsTotal: Math.floor(Math.random() * 100) + 10,
        testsPassed: 0,
        testsFailed: 0,
        branch: `feature/branch-${index + 1}`,
        author: `user${(index % 5) + 1}@adobe.com`,
        commit: `abc123${index.toString().padStart(2, '0')}`
    })).map(suite => ({
        ...suite,
        testsPassed: Math.floor(suite.testsTotal * (0.7 + Math.random() * 0.25)),
        testsFailed: 0
    })).map(suite => ({
        ...suite,
        testsFailed: suite.testsTotal - suite.testsPassed
    }));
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

export const RecentSuiteRunsPage: React.FC = () => {
    const [suiteData, setSuiteData] = useState(generateSuiteRunData());
    const [isLoading, setIsLoading] = useState(false);
    const [searchText, setSearchText] = useState('');
    const [selectedEnvironment, setSelectedEnvironment] = useState('all');

    const handleRefresh = () => {
        setIsLoading(true);
        setTimeout(() => {
            setSuiteData(generateSuiteRunData());
            setIsLoading(false);
        }, 1000);
    };

    const filteredData = suiteData.filter(item => {
        const matchesSearch = item.suiteName.toLowerCase().includes(searchText.toLowerCase()) ||
            item.author.toLowerCase().includes(searchText.toLowerCase()) ||
            item.branch.toLowerCase().includes(searchText.toLowerCase());
        const matchesEnvironment = selectedEnvironment === 'all' || item.environment === selectedEnvironment;
        return matchesSearch && matchesEnvironment;
    });

    const totalRuns = suiteData.length;
    const passedRuns = suiteData.filter(item => item.status === 'passed').length;
    const failedRuns = suiteData.filter(item => item.status === 'failed').length;
    const runningRuns = suiteData.filter(item => item.status === 'running').length;
    const avgDuration = Math.round(suiteData.reduce((sum, item) => sum + item.duration, 0) / totalRuns / 60);

    const formatDuration = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}m ${remainingSeconds}s`;
    };

    const getStatusBadgeVariant = (status: string) => {
        switch (status) {
            case 'passed': return 'positive';
            case 'failed': return 'negative';
            case 'running': return 'info';
            case 'queued': return 'neutral';
            default: return 'neutral';
        }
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
                    Recent Suite Runs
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
                Overview of recently executed test suites with timing, results, and performance analytics.
            </Text>

            {/* Key Metrics */}
            <Grid columns="repeat(auto-fit, minmax(280px, 1fr))" gap="size-300" marginBottom="size-400">
                <MetricCard
                    title="Total Runs"
                    value={totalRuns.toString()}
                    change="+12 from yesterday"
                    variant="positive"
                    icon={<Clock size="S" />}
                />
                <MetricCard
                    title="Success Rate"
                    value={`${Math.round((passedRuns / totalRuns) * 100)}%`}
                    change={passedRuns > failedRuns ? '+5% improvement' : '-2% decline'}
                    variant={passedRuns > failedRuns ? 'positive' : 'negative'}
                    icon={<CheckmarkCircle size="S" />}
                />
                <MetricCard
                    title="Currently Running"
                    value={runningRuns.toString()}
                    change="Active test suites"
                    variant="neutral"
                />
                <MetricCard
                    title="Avg Duration"
                    value={`${avgDuration}min`}
                    change="-2min faster"
                    variant="positive"
                />
            </Grid>

            {/* Filters and Controls */}
            <Well UNSAFE_style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                border: '1px solid #e1e5e9',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                marginBottom: '24px'
            }}>
                <Flex justifyContent="space-between" alignItems="end" gap="size-200">
                    <SearchField
                        label="Search Suites"
                        value={searchText}
                        onChange={setSearchText}
                        width="size-3600"
                    />
                    <Picker
                        label="Environment"
                        selectedKey={selectedEnvironment}
                        onSelectionChange={(key) => setSelectedEnvironment(key as string)}
                        width="size-2000"
                    >
                        <Item key="all">All Environments</Item>
                        <Item key="Production">Production</Item>
                        <Item key="Staging">Staging</Item>
                        <Item key="Development">Development</Item>
                    </Picker>
                </Flex>
            </Well>

            {/* Status Summary */}
            <Grid columns="repeat(4, 1fr)" gap="size-200" marginBottom="size-400">
                {[
                    { status: 'passed', count: passedRuns, label: 'Passed', variant: 'positive' },
                    { status: 'failed', count: failedRuns, label: 'Failed', variant: 'negative' },
                    { status: 'running', count: runningRuns, label: 'Running', variant: 'info' },
                    { status: 'queued', count: totalRuns - passedRuns - failedRuns - runningRuns, label: 'Queued', variant: 'neutral' }
                ].map((item) => (
                    <View key={item.status}
                        padding="size-200"
                        UNSAFE_style={{
                            background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                            borderRadius: '8px',
                            border: '1px solid #e9ecef',
                            textAlign: 'center'
                        }}
                    >
                        <Flex direction="column" gap="size-100" alignItems="center">
                            <Badge variant={item.variant as any}>{item.label}</Badge>
                            <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>
                                {item.count}
                            </Text>
                            <Text UNSAFE_style={{ fontSize: '12px', color: '#6c757d' }}>
                                {((item.count / totalRuns) * 100).toFixed(1)}%
                            </Text>
                        </Flex>
                    </View>
                ))}
            </Grid>

            {/* Suite Runs Table */}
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
                        Suite Run Details
                    </Heading>

                    {isLoading ? (
                        <Flex justifyContent="center" alignItems="center" height="300px">
                            <ProgressBar isIndeterminate aria-label="Loading suite run data" />
                        </Flex>
                    ) : (
                        <TableView aria-label="Suite run data">
                            <TableHeader>
                                <Column key="suiteName">Suite Name</Column>
                                <Column key="environment">Environment</Column>
                                <Column key="status">Status</Column>
                                <Column key="progress">Progress</Column>
                                <Column key="duration">Duration</Column>
                                <Column key="author">Author</Column>
                                <Column key="branch">Branch</Column>
                                <Column key="startTime">Started</Column>
                            </TableHeader>
                            <TableBody>
                                {filteredData.map((item) => (
                                    <Row key={item.id}>
                                        <Cell>{item.suiteName}</Cell>
                                        <Cell>
                                            <Badge variant={
                                                item.environment === 'Production' ? 'positive' :
                                                    item.environment === 'Staging' ? 'info' : 'neutral'
                                            }>
                                                {item.environment}
                                            </Badge>
                                        </Cell>
                                        <Cell>
                                            <Badge variant={getStatusBadgeVariant(item.status)}>
                                                {item.status}
                                            </Badge>
                                        </Cell>
                                        <Cell>
                                            <Flex alignItems="center" gap="size-100">
                                                <Text UNSAFE_style={{ fontSize: '12px', minWidth: '60px' }}>
                                                    {item.testsPassed}/{item.testsTotal}
                                                </Text>
                                                <Meter
                                                    value={(item.testsPassed / item.testsTotal) * 100}
                                                    variant={item.status === 'passed' ? 'positive' :
                                                        item.status === 'failed' ? 'critical' : 'info'}
                                                    size="S"
                                                    showValueLabel={false}
                                                    width="size-1000"
                                                />
                                            </Flex>
                                        </Cell>
                                        <Cell>{formatDuration(item.duration)}</Cell>
                                        <Cell>{item.author}</Cell>
                                        <Cell>
                                            <Text UNSAFE_style={{
                                                fontSize: '12px',
                                                fontFamily: 'monospace',
                                                color: '#6c757d'
                                            }}>
                                                {item.branch}
                                            </Text>
                                        </Cell>
                                        <Cell>{new Date(item.startTime).toLocaleString()}</Cell>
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