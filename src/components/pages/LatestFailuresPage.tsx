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
    ContextualHelp,
    Content,
    Header
} from '@adobe/react-spectrum';
import Refresh from '@spectrum-icons/workflow/Refresh';
import DataDownload from '@spectrum-icons/workflow/DataDownload';
import Settings from '@spectrum-icons/workflow/Settings';
import Alert from '@spectrum-icons/workflow/Alert';
import Bug from '@spectrum-icons/workflow/Bug';
import InfoOutline from '@spectrum-icons/workflow/InfoOutline';

// Generate mock failure data
const generateFailureData = () => {
    const testNames = [
        'Login Authentication Test', 'File Upload Validation', 'Payment Processing Flow',
        'User Profile Update', 'Email Notification Service', 'Database Connection Pool',
        'API Rate Limiting', 'Image Resize Operation', 'Data Export Function',
        'Session Management', 'Cache Invalidation', 'Search Functionality'
    ];

    const errorTypes = [
        'NullPointerException', 'TimeoutException', 'ValidationError',
        'NetworkConnectionError', 'FileNotFoundException', 'MemoryLeakError',
        'DatabaseConnectionTimeout', 'AuthenticationFailure', 'PermissionDenied'
    ];

    const environments = ['Production', 'Staging', 'Development'];

    return Array.from({ length: 15 }, (_, index) => ({
        id: index + 1,
        testName: testNames[index % testNames.length],
        errorType: errorTypes[index % errorTypes.length],
        environment: environments[index % environments.length],
        timestamp: new Date(Date.now() - Math.random() * 86400000 * 7).toISOString(),
        frequency: Math.floor(Math.random() * 50) + 1,
        severity: ['Critical', 'High', 'Medium', 'Low'][Math.floor(Math.random() * 4)],
        status: ['New', 'Investigating', 'In Progress', 'Resolved'][Math.floor(Math.random() * 4)],
        assignee: `engineer${(index % 5) + 1}@adobe.com`,
        stackTrace: `Error at line ${Math.floor(Math.random() * 1000) + 1} in ${testNames[index % testNames.length].replace(/\s+/g, '')}.test.js\n  at Object.test (${testNames[index % testNames.length].replace(/\s+/g, '')}.js:${Math.floor(Math.random() * 100) + 1})\n  at TestRunner.run (runner.js:${Math.floor(Math.random() * 50) + 1})`,
        recommendation: `Consider adding null checks, implementing retry logic, or updating timeout configurations.`,
        affectedUsers: Math.floor(Math.random() * 1000) + 10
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

export const LatestFailuresPage: React.FC = () => {
    const [failureData, setFailureData] = useState(generateFailureData());
    const [isLoading, setIsLoading] = useState(false);
    const [searchText, setSearchText] = useState('');
    const [selectedSeverity, setSelectedSeverity] = useState('all');
    const [selectedEnvironment, setSelectedEnvironment] = useState('all');

    const handleRefresh = () => {
        setIsLoading(true);
        setTimeout(() => {
            setFailureData(generateFailureData());
            setIsLoading(false);
        }, 1000);
    };

    const filteredData = failureData.filter(item => {
        const matchesSearch = item.testName.toLowerCase().includes(searchText.toLowerCase()) ||
            item.errorType.toLowerCase().includes(searchText.toLowerCase()) ||
            item.assignee.toLowerCase().includes(searchText.toLowerCase());
        const matchesSeverity = selectedSeverity === 'all' || item.severity === selectedSeverity;
        const matchesEnvironment = selectedEnvironment === 'all' || item.environment === selectedEnvironment;
        return matchesSearch && matchesSeverity && matchesEnvironment;
    });

    const totalFailures = failureData.length;
    const criticalFailures = failureData.filter(item => item.severity === 'Critical').length;
    const resolvedFailures = failureData.filter(item => item.status === 'Resolved').length;
    const avgResolutionTime = '4.2 hours'; // Mock data

    const getSeverityVariant = (severity: string) => {
        switch (severity) {
            case 'Critical': return 'negative';
            case 'High': return 'yellow';
            case 'Medium': return 'info';
            case 'Low': return 'positive';
            default: return 'neutral';
        }
    };

    const getStatusVariant = (status: string) => {
        switch (status) {
            case 'Resolved': return 'positive';
            case 'In Progress': return 'info';
            case 'Investigating': return 'yellow';
            case 'New': return 'negative';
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
                    Latest Failures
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
                Analysis of recent test failures with error details, stack traces, and intelligent debugging recommendations.
            </Text>

            {/* Key Metrics */}
            <Grid columns="repeat(auto-fit, minmax(280px, 1fr))" gap="size-300" marginBottom="size-400">
                <MetricCard
                    title="Total Failures"
                    value={totalFailures.toString()}
                    change="+3 from yesterday"
                    variant="negative"
                    icon={<Alert size="S" />}
                />
                <MetricCard
                    title="Critical Issues"
                    value={criticalFailures.toString()}
                    change={criticalFailures < 3 ? 'Under control' : 'Needs attention'}
                    variant={criticalFailures < 3 ? 'positive' : 'negative'}
                    icon={<Bug size="S" />}
                />
                <MetricCard
                    title="Resolution Rate"
                    value={`${Math.round((resolvedFailures / totalFailures) * 100)}%`}
                    change="+15% this week"
                    variant="positive"
                />
                <MetricCard
                    title="Avg Resolution Time"
                    value={avgResolutionTime}
                    change="-1.2hr improvement"
                    variant="positive"
                />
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
                        label="Search Failures"
                        value={searchText}
                        onChange={setSearchText}
                        width="size-3600"
                    />
                    <Picker
                        label="Severity"
                        selectedKey={selectedSeverity}
                        onSelectionChange={(key) => setSelectedSeverity(key as string)}
                        width="size-1600"
                    >
                        <Item key="all">All Severities</Item>
                        <Item key="Critical">Critical</Item>
                        <Item key="High">High</Item>
                        <Item key="Medium">Medium</Item>
                        <Item key="Low">Low</Item>
                    </Picker>
                    <Picker
                        label="Environment"
                        selectedKey={selectedEnvironment}
                        onSelectionChange={(key) => setSelectedEnvironment(key as string)}
                        width="size-1600"
                    >
                        <Item key="all">All Environments</Item>
                        <Item key="Production">Production</Item>
                        <Item key="Staging">Staging</Item>
                        <Item key="Development">Development</Item>
                    </Picker>
                </Flex>
            </Well>

            {/* Failure Analysis Table */}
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
                        Failure Details & Debugging Information
                    </Heading>

                    {isLoading ? (
                        <Flex justifyContent="center" alignItems="center" height="400px">
                            <ProgressBar isIndeterminate aria-label="Loading failure data" />
                        </Flex>
                    ) : (
                        <TableView aria-label="Latest failures data">
                            <TableHeader>
                                <Column key="testName">Test Name</Column>
                                <Column key="errorType">Error Type</Column>
                                <Column key="severity">Severity</Column>
                                <Column key="environment">Environment</Column>
                                <Column key="frequency">Frequency</Column>
                                <Column key="status">Status</Column>
                                <Column key="assignee">Assignee</Column>
                                <Column key="timestamp">Last Occurrence</Column>
                                <Column key="actions">Actions</Column>
                            </TableHeader>
                            <TableBody>
                                {filteredData.map((item) => (
                                    <Row key={item.id}>
                                        <Cell>
                                            <Text UNSAFE_style={{ fontWeight: 500 }}>
                                                {item.testName}
                                            </Text>
                                        </Cell>
                                        <Cell>
                                            <Text UNSAFE_style={{
                                                fontFamily: 'monospace',
                                                fontSize: '12px',
                                                color: '#dc2626'
                                            }}>
                                                {item.errorType}
                                            </Text>
                                        </Cell>
                                        <Cell>
                                            <Badge variant={getSeverityVariant(item.severity) as any}>
                                                {item.severity}
                                            </Badge>
                                        </Cell>
                                        <Cell>
                                            <Badge variant={
                                                item.environment === 'Production' ? 'negative' :
                                                    item.environment === 'Staging' ? 'yellow' : 'info'
                                            }>
                                                {item.environment}
                                            </Badge>
                                        </Cell>
                                        <Cell>{item.frequency}x</Cell>
                                        <Cell>
                                            <Badge variant={getStatusVariant(item.status) as any}>
                                                {item.status}
                                            </Badge>
                                        </Cell>
                                        <Cell>
                                            <Text UNSAFE_style={{ fontSize: '12px' }}>
                                                {item.assignee}
                                            </Text>
                                        </Cell>
                                        <Cell>
                                            <Text UNSAFE_style={{ fontSize: '12px' }}>
                                                {new Date(item.timestamp).toLocaleString()}
                                            </Text>
                                        </Cell>
                                        <Cell>
                                            <ContextualHelp>
                                                <Header>
                                                    <Flex alignItems="center" gap="size-100">
                                                        <Bug size="S" />
                                                        <Text>Debug Information</Text>
                                                    </Flex>
                                                </Header>
                                                <Content>
                                                    <Flex direction="column" gap="size-200">
                                                        <View>
                                                            <Text UNSAFE_style={{ fontWeight: 600, marginBottom: '8px' }}>
                                                                Stack Trace:
                                                            </Text>
                                                            <Text UNSAFE_style={{
                                                                fontFamily: 'monospace',
                                                                fontSize: '11px',
                                                                backgroundColor: '#f8f9fa',
                                                                padding: '8px',
                                                                borderRadius: '4px',
                                                                whiteSpace: 'pre-wrap'
                                                            }}>
                                                                {item.stackTrace}
                                                            </Text>
                                                        </View>
                                                        <View>
                                                            <Text UNSAFE_style={{ fontWeight: 600, marginBottom: '8px' }}>
                                                                Recommendation:
                                                            </Text>
                                                            <Text UNSAFE_style={{ fontSize: '13px', lineHeight: '1.4' }}>
                                                                {item.recommendation}
                                                            </Text>
                                                        </View>
                                                        <View>
                                                            <Text UNSAFE_style={{ fontWeight: 600, marginBottom: '4px' }}>
                                                                Affected Users:
                                                            </Text>
                                                            <Text>{item.affectedUsers.toLocaleString()}</Text>
                                                        </View>
                                                    </Flex>
                                                </Content>
                                            </ContextualHelp>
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