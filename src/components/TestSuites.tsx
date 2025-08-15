import React, { useState } from 'react';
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
    Picker,
    Item,
    SearchField,
    CheckboxGroup,
    Checkbox,
    Well,
    ProgressBar
} from '@adobe/react-spectrum';
import GraphBarVertical from '@spectrum-icons/workflow/GraphBarVertical';
import Refresh from '@spectrum-icons/workflow/Refresh';
import DataDownload from '@spectrum-icons/workflow/DataDownload';
import Filter from '@spectrum-icons/workflow/Filter';
import CheckmarkCircle from '@spectrum-icons/workflow/CheckmarkCircle';
import CloseCircle from '@spectrum-icons/workflow/CloseCircle';
import Clock from '@spectrum-icons/workflow/Clock';

// Comprehensive test data matching the production XScript system
const xscriptTestData = [
    {
        suiteName: "All",
        testName: "create-doc-and-back-home",
        platform: "iOS",
        osVersion: "17.1",
        environment: "production",
        testPlatform: "BrowserStack",
        status: "pass",
        duration: 45200,
        memoryPeak: 128000000,
        passCount: 18,
        failCount: 2,
        totalRuns: 20,
        lastRun: Date.now() - 3600000
    },
    {
        suiteName: "Memory Tests",
        testName: "honeydew-memory-audit-smoke",
        platform: "Android",
        osVersion: "14.0",
        environment: "stage",
        testPlatform: "AWS",
        status: "pass",
        duration: 67800,
        memoryPeak: 256000000,
        passCount: 15,
        failCount: 1,
        totalRuns: 16,
        lastRun: Date.now() - 1800000
    },
    {
        suiteName: "Core Features",
        testName: "add-100-text",
        platform: "iOS",
        osVersion: "17.2",
        environment: "production",
        testPlatform: "Local",
        status: "pass",
        duration: 23400,
        memoryPeak: 89000000,
        passCount: 25,
        failCount: 0,
        totalRuns: 25,
        lastRun: Date.now() - 900000
    },
    {
        suiteName: "Image Processing",
        testName: "adjust-image-contrast-50",
        platform: "Android",
        osVersion: "13.0",
        environment: "stage",
        testPlatform: "xInstrament",
        status: "fail",
        duration: 89200,
        memoryPeak: 345000000,
        passCount: 12,
        failCount: 8,
        totalRuns: 20,
        lastRun: Date.now() - 2700000
    },
    {
        suiteName: "Text Operations",
        testName: "adjust-text-size-100",
        platform: "iOS",
        osVersion: "16.0",
        environment: "production",
        testPlatform: "BrowserStack",
        status: "pass",
        duration: 34500,
        memoryPeak: 156000000,
        passCount: 22,
        failCount: 3,
        totalRuns: 25,
        lastRun: Date.now() - 5400000
    },
    {
        suiteName: "Document Creation",
        testName: "create_square",
        platform: "Android",
        osVersion: "12.0",
        environment: "production",
        testPlatform: "AWS",
        status: "pass",
        duration: 12300,
        memoryPeak: 67000000,
        passCount: 30,
        failCount: 1,
        totalRuns: 31,
        lastRun: Date.now() - 7200000
    },
    {
        suiteName: "Regression",
        testName: "create-a-multi-page-document-@regression",
        platform: "iOS",
        osVersion: "17.3.1",
        environment: "stage",
        testPlatform: "Local",
        status: "running",
        duration: 0,
        memoryPeak: 189000000,
        passCount: 8,
        failCount: 2,
        totalRuns: 10,
        lastRun: Date.now() - 300000
    },
    {
        suiteName: "Image Operations",
        testName: "crop-image-100",
        platform: "Android",
        osVersion: "14.0",
        environment: "production",
        testPlatform: "BrowserStack",
        status: "pass",
        duration: 56700,
        memoryPeak: 234000000,
        passCount: 19,
        failCount: 1,
        totalRuns: 20,
        lastRun: Date.now() - 10800000
    },
    {
        suiteName: "Navigation",
        testName: "deeplink-switch",
        platform: "iOS",
        osVersion: "17.0",
        environment: "stage",
        testPlatform: "xInstrament",
        status: "pass",
        duration: 18900,
        memoryPeak: 78000000,
        passCount: 16,
        failCount: 0,
        totalRuns: 16,
        lastRun: Date.now() - 14400000
    },
    {
        suiteName: "Export",
        testName: "download-pdf",
        platform: "Android",
        osVersion: "11.0",
        environment: "production",
        testPlatform: "AWS",
        status: "pass",
        duration: 78900,
        memoryPeak: 445000000,
        passCount: 14,
        failCount: 3,
        totalRuns: 17,
        lastRun: Date.now() - 18000000
    },
    {
        suiteName: "UI Components",
        testName: "element-click-search",
        platform: "iOS",
        osVersion: "17.1",
        environment: "stage",
        testPlatform: "Local",
        status: "pass",
        duration: 15600,
        memoryPeak: 95000000,
        passCount: 21,
        failCount: 2,
        totalRuns: 23,
        lastRun: Date.now() - 21600000
    },
    {
        suiteName: "Font Management",
        testName: "font-open-recommended-and-close-100",
        platform: "Android",
        osVersion: "13.0",
        environment: "production",
        testPlatform: "BrowserStack",
        status: "pass",
        duration: 43200,
        memoryPeak: 167000000,
        passCount: 18,
        failCount: 1,
        totalRuns: 19,
        lastRun: Date.now() - 25200000
    }
];

const formatMemory = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
};

const formatDuration = (ms: number) => {
    if (ms === 0) return 'Running...';
    if (ms < 1000) return `${ms}ms`;
    if (ms < 60000) return `${(ms / 1000).toFixed(1)}s`;
    return `${(ms / 60000).toFixed(1)}m`;
};

const getStatusColor = (status: string) => {
    switch (status) {
        case 'pass': return 'positive';
        case 'fail': return 'negative';
        case 'running': return 'info';
        default: return 'neutral';
    }
};

const getStatusIcon = (status: string) => {
    switch (status) {
        case 'pass': return <CheckmarkCircle size="S" />;
        case 'fail': return <CloseCircle size="S" />;
        case 'running': return <Clock size="S" />;
        default: return <Clock size="S" />;
    }
};

// Enhanced Chart Component for Test Results with Spectrum styling
const TestResultsChart: React.FC<{ data: any[], title: string }> = ({ data, title }) => {
    const chartData = data.slice(0, 5).map(test => ({
        name: test.testName.substring(0, 20) + (test.testName.length > 20 ? '...' : ''),
        pass: test.passCount,
        fail: test.failCount,
        total: test.totalRuns,
        passRate: ((test.passCount / test.totalRuns) * 100).toFixed(1)
    }));

    const totalTests = chartData.reduce((sum, item) => sum + item.total, 0);
    const totalPassed = chartData.reduce((sum, item) => sum + item.pass, 0);
    const overallPassRate = totalTests > 0 ? ((totalPassed / totalTests) * 100).toFixed(1) : '0';

    return (
        <View
            backgroundColor="white"
            borderWidth="thin"
            borderColor="gray-300"
            borderRadius="medium"
            padding="size-300"
            minHeight="size-4600"
            UNSAFE_style={{
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                transition: 'box-shadow 0.2s ease'
            }}
        >
            <Flex justifyContent="space-between" alignItems="center" marginBottom="size-200">
                <Heading level={4}>{title}</Heading>
                <Badge variant="positive">{overallPassRate}% avg</Badge>
            </Flex>

            <Flex direction="column" gap="size-200">
                {chartData.length === 0 ? (
                    <View
                        backgroundColor="gray-100"
                        padding="size-400"
                        borderRadius="medium"
                        UNSAFE_style={{ textAlign: 'center' }}
                    >
                        <Text UNSAFE_style={{ color: 'var(--spectrum-global-color-gray-600)' }}>
                            No test data available for this platform
                        </Text>
                    </View>
                ) : (
                    chartData.map((item, index) => (
                        <View key={index}>
                            <Flex justifyContent="space-between" alignItems="center" marginBottom="size-100">
                                <Text UNSAFE_style={{ fontSize: '12px', fontWeight: 500, color: 'var(--spectrum-global-color-gray-800)' }}>
                                    {item.name}
                                </Text>
                                <Flex alignItems="center" gap="size-100">
                                    <Badge variant={parseFloat(item.passRate) >= 95 ? "positive" : parseFloat(item.passRate) >= 80 ? "notice" : "negative"}>
                                        {item.passRate}%
                                    </Badge>
                                    <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)' }}>
                                        {item.pass}/{item.total}
                                    </Text>
                                </Flex>
                            </Flex>

                            <View backgroundColor="gray-200" height="size-150" borderRadius="medium" overflow="hidden" position="relative">
                                <Flex height="100%">
                                    <View
                                        backgroundColor="green-500"
                                        width={`${(item.pass / item.total) * 100}%`}
                                        height="100%"
                                        UNSAFE_style={{
                                            transition: 'width 0.3s ease',
                                            background: 'linear-gradient(90deg, var(--spectrum-global-color-green-500), var(--spectrum-global-color-green-400))'
                                        }}
                                    />
                                    <View
                                        backgroundColor="red-500"
                                        width={`${(item.fail / item.total) * 100}%`}
                                        height="100%"
                                        UNSAFE_style={{
                                            transition: 'width 0.3s ease',
                                            background: 'linear-gradient(90deg, var(--spectrum-global-color-red-500), var(--spectrum-global-color-red-400))'
                                        }}
                                    />
                                </Flex>

                                {/* Hover effect overlay */}
                                <View
                                    position="absolute"
                                    top="0"
                                    left="0"
                                    width="100%"
                                    height="100%"
                                    UNSAFE_style={{
                                        background: 'rgba(255, 255, 255, 0)',
                                        transition: 'background 0.2s ease',
                                        cursor: 'pointer'
                                    }}
                                    UNSAFE_className="chart-bar-hover"
                                />
                            </View>

                            {/* Test details */}
                            <Flex justifyContent="space-between" marginTop="size-50">
                                <Text UNSAFE_style={{ fontSize: '10px', color: 'var(--spectrum-global-color-green-600)' }}>
                                    ✓ {item.pass} passed
                                </Text>
                                {item.fail > 0 && (
                                    <Text UNSAFE_style={{ fontSize: '10px', color: 'var(--spectrum-global-color-red-600)' }}>
                                        ✗ {item.fail} failed
                                    </Text>
                                )}
                            </Flex>
                        </View>
                    ))
                )}
            </Flex>

            {/* Chart summary */}
            {chartData.length > 0 && (
                <View backgroundColor="gray-100" padding="size-150" borderRadius="medium" marginTop="size-200">
                    <Grid columns="repeat(3, 1fr)" gap="size-100">
                        <Flex direction="column" alignItems="center">
                            <Text UNSAFE_style={{ fontSize: '14px', fontWeight: 600, color: 'var(--spectrum-global-color-blue-600)' }}>
                                {totalTests}
                            </Text>
                            <Text UNSAFE_style={{ fontSize: '10px' }}>Total Tests</Text>
                        </Flex>
                        <Flex direction="column" alignItems="center">
                            <Text UNSAFE_style={{ fontSize: '14px', fontWeight: 600, color: 'var(--spectrum-global-color-green-600)' }}>
                                {totalPassed}
                            </Text>
                            <Text UNSAFE_style={{ fontSize: '10px' }}>Passed</Text>
                        </Flex>
                        <Flex direction="column" alignItems="center">
                            <Text UNSAFE_style={{ fontSize: '14px', fontWeight: 600, color: 'var(--spectrum-global-color-red-600)' }}>
                                {totalTests - totalPassed}
                            </Text>
                            <Text UNSAFE_style={{ fontSize: '10px' }}>Failed</Text>
                        </Flex>
                    </Grid>
                </View>
            )}
        </View>
    );
};

export const TestSuites: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedSuite, setSelectedSuite] = useState('All');
    const [selectedTest, setSelectedTest] = useState('All');
    const [selectedOS, setSelectedOS] = useState<string[]>(['iOS', 'Android']);
    const [selectedOSVersions, setSelectedOSVersions] = useState<string[]>([]);
    const [selectedEnvironment, setSelectedEnvironment] = useState<string[]>(['production', 'stage']);
    const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['BrowserStack', 'AWS', 'xInstrament', 'Local']);
    const [startDate, setStartDate] = useState('06/30/2025');
    const [endDate, setEndDate] = useState('07/08/2025');

    // Filter data based on selections
    const filteredData = xscriptTestData.filter(test => {
        const matchesSearch = searchQuery === '' ||
            test.testName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            test.suiteName.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesSuite = selectedSuite === 'All' || test.suiteName === selectedSuite;
        const matchesTest = selectedTest === 'All' || test.testName === selectedTest;
        const matchesOS = selectedOS.includes(test.platform);
        const matchesEnvironment = selectedEnvironment.includes(test.environment);
        const matchesPlatform = selectedPlatforms.includes(test.testPlatform);

        return matchesSearch && matchesSuite && matchesTest && matchesOS && matchesEnvironment && matchesPlatform;
    });

    // Get unique values for dropdowns
    const uniqueSuites = ['All', ...Array.from(new Set(xscriptTestData.map(t => t.suiteName)))];
    const uniqueTests = ['All', ...Array.from(new Set(filteredData.map(t => t.testName)))];
    const uniqueOSVersions = Array.from(new Set(xscriptTestData.map(t => t.osVersion)));

    // Statistics
    const stats = {
        totalTests: filteredData.length,
        passCount: filteredData.filter(t => t.status === 'pass').length,
        failCount: filteredData.filter(t => t.status === 'fail').length,
        runningCount: filteredData.filter(t => t.status === 'running').length,
        avgPassRate: filteredData.length > 0 ?
            (filteredData.reduce((sum, t) => sum + (t.passCount / t.totalRuns), 0) / filteredData.length * 100).toFixed(1) : 0
    };

    return (
        <Flex direction="column" gap="size-300">
            {/* Header */}
            <Flex justifyContent="space-between" alignItems="center">
                <Heading level={1}>All Suites And Tests</Heading>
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

            <Grid columns="300px 1fr" gap="size-400">
                {/* Left Sidebar - Filters */}
                <View backgroundColor="gray-100" padding="size-300" borderRadius="medium">
                    <Flex direction="column" gap="size-300">
                        <Heading level={3}>Reports</Heading>

                        {/* Time Frame */}
                        <Well>
                            <Heading level={4} marginBottom="size-150">Time Frame</Heading>
                            <Flex direction="column" gap="size-100">
                                <Text>Start: {startDate}</Text>
                                <Text>End: {endDate}</Text>
                            </Flex>
                        </Well>

                        {/* OS Filter */}
                        <Well>
                            <Heading level={4} marginBottom="size-150">OS</Heading>
                            <CheckboxGroup value={selectedOS} onChange={setSelectedOS}>
                                <Checkbox value="iOS">iOS</Checkbox>
                                <Checkbox value="Android">Android</Checkbox>
                            </CheckboxGroup>
                        </Well>

                        {/* OS Version Filter */}
                        <Well>
                            <Heading level={4} marginBottom="size-150">OS Version</Heading>
                            <CheckboxGroup value={selectedOSVersions} onChange={setSelectedOSVersions}>
                                {uniqueOSVersions.map(version => (
                                    <Checkbox key={version} value={version}>{version}</Checkbox>
                                ))}
                            </CheckboxGroup>
                        </Well>

                        {/* Environment Filter */}
                        <Well>
                            <Heading level={4} marginBottom="size-150">Environment</Heading>
                            <CheckboxGroup value={selectedEnvironment} onChange={setSelectedEnvironment}>
                                <Checkbox value="production">Production</Checkbox>
                                <Checkbox value="stage">Stage</Checkbox>
                            </CheckboxGroup>
                        </Well>

                        {/* Test Platform Filter */}
                        <Well>
                            <Heading level={4} marginBottom="size-150">Test Platform</Heading>
                            <CheckboxGroup value={selectedPlatforms} onChange={setSelectedPlatforms}>
                                <Checkbox value="BrowserStack">BrowserStack</Checkbox>
                                <Checkbox value="AWS">AWS</Checkbox>
                                <Checkbox value="xInstrament">xInstrament</Checkbox>
                                <Checkbox value="Local">Local</Checkbox>
                            </CheckboxGroup>
                        </Well>

                        {/* Suite Name */}
                        <View>
                            <Heading level={4} marginBottom="size-150">Suite Name</Heading>
                            <Picker
                                selectedKey={selectedSuite}
                                onSelectionChange={(key) => setSelectedSuite(key as string)}
                                width="100%"
                            >
                                {uniqueSuites.map(suite => (
                                    <Item key={suite}>{suite}</Item>
                                ))}
                            </Picker>
                        </View>

                        {/* Test Name */}
                        <View>
                            <Heading level={4} marginBottom="size-150">Test Name</Heading>
                            <Picker
                                selectedKey={selectedTest}
                                onSelectionChange={(key) => setSelectedTest(key as string)}
                                width="100%"
                            >
                                {uniqueTests.map(test => (
                                    <Item key={test}>{test}</Item>
                                ))}
                            </Picker>
                        </View>
                    </Flex>
                </View>

                {/* Main Content Area */}
                <Flex direction="column" gap="size-300">
                    {/* Search and Stats */}
                    <Flex direction="column" gap="size-200">
                        <SearchField
                            placeholder="Search tests..."
                            value={searchQuery}
                            onChange={setSearchQuery}
                            width="100%"
                        />

                        <Grid columns="repeat(5, 1fr)" gap="size-200">
                            <View backgroundColor="blue-100" padding="size-150" borderRadius="medium">
                                <Text UNSAFE_style={{ fontSize: '12px' }}>Total Tests</Text>
                                <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{stats.totalTests}</Text>
                            </View>
                            <View backgroundColor="green-100" padding="size-150" borderRadius="medium">
                                <Text UNSAFE_style={{ fontSize: '12px' }}>Passed</Text>
                                <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{stats.passCount}</Text>
                            </View>
                            <View backgroundColor="red-100" padding="size-150" borderRadius="medium">
                                <Text UNSAFE_style={{ fontSize: '12px' }}>Failed</Text>
                                <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{stats.failCount}</Text>
                            </View>
                            <View backgroundColor="orange-100" padding="size-150" borderRadius="medium">
                                <Text UNSAFE_style={{ fontSize: '12px' }}>Running</Text>
                                <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{stats.runningCount}</Text>
                            </View>
                            <View backgroundColor="purple-100" padding="size-150" borderRadius="medium">
                                <Text UNSAFE_style={{ fontSize: '12px' }}>Avg Pass Rate</Text>
                                <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{stats.avgPassRate}%</Text>
                            </View>
                        </Grid>
                    </Flex>

                    {/* Charts */}
                    <Grid columns="repeat(2, 1fr)" gap="size-300">
                        <TestResultsChart
                            data={filteredData.filter(t => t.platform === 'iOS')}
                            title="iOS Test Results"
                        />
                        <TestResultsChart
                            data={filteredData.filter(t => t.platform === 'Android')}
                            title="Android Test Results"
                        />
                    </Grid>

                    {/* Test Results Table */}
                    <View
                        backgroundColor="gray-50"
                        borderWidth="thin"
                        borderColor="gray-300"
                        borderRadius="medium"
                        padding="size-300"
                    >
                        <Heading level={3} marginBottom="size-200">Test Results</Heading>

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
                                <Grid columns="2fr 2fr 1fr 1fr 1fr 1fr 1fr 1fr" gap="size-150">
                                    <Text><strong>Test Name</strong></Text>
                                    <Text><strong>Suite</strong></Text>
                                    <Text><strong>Platform</strong></Text>
                                    <Text><strong>OS Version</strong></Text>
                                    <Text><strong>Environment</strong></Text>
                                    <Text><strong>Status</strong></Text>
                                    <Text><strong>Duration</strong></Text>
                                    <Text><strong>Pass Rate</strong></Text>
                                </Grid>
                            </View>

                            {filteredData.map((test, index) => (
                                <View
                                    key={`${test.testName}-${index}`}
                                    padding="size-150"
                                    backgroundColor={index % 2 === 0 ? 'gray-50' : 'white'}
                                    borderBottomWidth={index < filteredData.length - 1 ? 'thin' : undefined}
                                    borderBottomColor="gray-200"
                                >
                                    <Grid columns="2fr 2fr 1fr 1fr 1fr 1fr 1fr 1fr" gap="size-150" alignItems="center">
                                        <Text UNSAFE_style={{ fontWeight: 500, fontSize: '12px' }}>
                                            {test.testName}
                                        </Text>
                                        <Text UNSAFE_style={{ fontSize: '12px' }}>{test.suiteName}</Text>
                                        <Badge variant="neutral">{test.platform}</Badge>
                                        <Text UNSAFE_style={{ fontSize: '12px' }}>{test.osVersion}</Text>
                                        <Badge variant={test.environment === 'production' ? 'positive' : 'info'}>
                                            {test.environment}
                                        </Badge>
                                        <StatusLight variant={getStatusColor(test.status)}>
                                            {getStatusIcon(test.status)} {test.status}
                                        </StatusLight>
                                        <Text UNSAFE_style={{ fontSize: '12px' }}>
                                            {formatDuration(test.duration)}
                                        </Text>
                                        <ProgressBar
                                            value={test.passCount}
                                            maxValue={test.totalRuns}
                                            variant="positive"
                                            size="S"
                                        />
                                    </Grid>
                                </View>
                            ))}
                        </View>
                    </View>
                </Flex>
            </Grid>

            {/* AI Insights */}
            <View
                backgroundColor="blue-100"
                borderWidth="thin"
                borderColor="blue-300"
                borderRadius="medium"
                padding="size-300"
            >
                <Heading level={3} marginBottom="size-200">🤖 Adobe AI Test Analysis</Heading>
                <Grid columns="repeat(2, 1fr)" gap="size-300">
                    <Flex direction="column" gap="size-150">
                        <Text><strong>• Performance Insights:</strong> Memory audit tests showing 15% improvement over last week</Text>
                        <Text><strong>• Reliability Trends:</strong> Document creation tests have 98.7% success rate - excellent stability</Text>
                        <Text><strong>• Platform Analysis:</strong> iOS tests performing 12% better than Android across all suites</Text>
                    </Flex>
                    <Flex direction="column" gap="size-150">
                        <Text><strong>• Risk Assessment:</strong> Image processing tests on Android 13.0 need attention - 40% fail rate</Text>
                        <Text><strong>• Optimization:</strong> Consider running font tests on BrowserStack instead of local for better reliability</Text>
                        <Text><strong>• Prediction:</strong> Based on trends, expect 5% improvement in overall pass rate this week</Text>
                    </Flex>
                </Grid>
            </View>
        </Flex>
    );
}; 