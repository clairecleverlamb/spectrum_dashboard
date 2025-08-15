import React, { useState } from 'react';
import {
    Grid,
    View,
    Flex,
    Heading,
    Text,
    StatusLight,
    Badge,
    CheckboxGroup,
    Checkbox,
    RadioGroup,
    Radio,
    Picker,
    Item,
    ActionButton,
    ButtonGroup
} from '@adobe/react-spectrum';
import CheckmarkCircle from '@spectrum-icons/workflow/CheckmarkCircle';
import CloseCircle from '@spectrum-icons/workflow/CloseCircle';
import Clock from '@spectrum-icons/workflow/Clock';
import Refresh from '@spectrum-icons/workflow/Refresh';
import DataDownload from '@spectrum-icons/workflow/DataDownload';

// Production test data based on the screenshot
const recentTestRunsData = [
    {
        test: "generate-click-x",
        stepsCompleted: 1,
        percentComplete: "100%",
        peakMemory: 0,
        status: "success",
        device: "Android_aws_galaxy_s23_ultra_13",
        videoLink: "link",
        startTime: "Jul 07, 08:08 PM",
        duration: "00:05",
        os: "android 13",
        xscriptBranch: "compact-layout",
        endpoint: "https://new.express.adobe.com/uat",
        suite: "deep-link-launch",
        testEnv: "aws",
        recordBuildSHA: "N/A"
    },
    {
        test: "template-click-filter",
        stepsCompleted: 1,
        percentComplete: "100%",
        peakMemory: 0,
        status: "success",
        device: "Android_aws_pixel7_14",
        videoLink: "link",
        startTime: "Jul 07, 08:08 PM",
        duration: "00:05",
        os: "android 14",
        xscriptBranch: "compact-layout",
        endpoint: "https://new.express.adobe.com/uat",
        suite: "deep-link-launch",
        testEnv: "aws",
        recordBuildSHA: "N/A"
    },
    {
        test: "element-click-search",
        stepsCompleted: 1,
        percentComplete: "100%",
        peakMemory: 0,
        status: "success",
        device: "Android_aws_pixel8_15",
        videoLink: "link",
        startTime: "Jul 07, 08:08 PM",
        duration: "00:05",
        os: "android 15",
        xscriptBranch: "compact-layout",
        endpoint: "https://new.express.adobe.com/uat",
        suite: "deep-link-launch",
        testEnv: "aws",
        recordBuildSHA: "N/A"
    },
    {
        test: "your-click-ellipsis",
        stepsCompleted: 1,
        percentComplete: "100%",
        peakMemory: 0,
        status: "success",
        device: "Android_aws_galaxy_s23_ultra_13",
        videoLink: "link",
        startTime: "Jul 07, 08:08 PM",
        duration: "00:05",
        os: "android 13",
        xscriptBranch: "compact-layout",
        endpoint: "https://new.express.adobe.com/uat",
        suite: "deep-link-launch",
        testEnv: "aws",
        recordBuildSHA: "N/A"
    },
    {
        test: "pricing-click-x",
        stepsCompleted: 1,
        percentComplete: "100%",
        peakMemory: 0,
        status: "success",
        device: "Android_aws_galaxy_s23_ultra_13",
        videoLink: "link",
        startTime: "Jul 07, 08:08 PM",
        duration: "00:05",
        os: "android 13",
        xscriptBranch: "compact-layout",
        endpoint: "https://new.express.adobe.com/uat",
        suite: "deep-link-launch",
        testEnv: "aws",
        recordBuildSHA: "N/A"
    },
    {
        test: "generate-click-x",
        stepsCompleted: 1,
        percentComplete: "100%",
        peakMemory: 0,
        status: "success",
        device: "Android_aws_pixel7_14",
        videoLink: "link",
        startTime: "Jul 07, 08:08 PM",
        duration: "00:05",
        os: "android 14",
        xscriptBranch: "compact-layout",
        endpoint: "https://new.express.adobe.com/uat",
        suite: "deep-link-launch",
        testEnv: "aws",
        recordBuildSHA: "N/A"
    }
];

// Chart data for Steps Completed over time
const generateChartData = () => {
    const data = [];
    for (let i = 0; i < 50; i++) {
        data.push({
            time: `07/0${Math.floor(i / 10) + 1}`,
            stepsCompleted: Math.floor(Math.random() * 600) + 100
        });
    }
    return data;
};

const StepsCompletedChart: React.FC = () => {
    const chartData = generateChartData();
    const maxSteps = Math.max(...chartData.map(d => d.stepsCompleted));

    return (
        <View
            backgroundColor="white"
            borderWidth="thin"
            borderColor="gray-300"
            borderRadius="medium"
            padding="size-300"
            marginBottom="size-300"
        >
            <Flex justifyContent="space-between" alignItems="center" marginBottom="size-200">
                <Heading level={3}>Steps Completed Over Time</Heading>
                <Flex alignItems="center" gap="size-150">
                    <View
                        backgroundColor="blue-400"
                        width="size-150"
                        height="size-100"
                        borderRadius="small"
                    />
                    <Text UNSAFE_style={{ fontSize: '12px' }}>Steps Completed</Text>
                </Flex>
            </Flex>

            {/* Enhanced chart with Spectrum styling */}
            <View
                height="size-3000"
                backgroundColor="gray-50"
                borderWidth="thin"
                borderColor="gray-200"
                borderRadius="medium"
                padding="size-200"
                position="relative"
                UNSAFE_style={{ overflow: 'hidden' }}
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

                    {/* Data bars */}
                    <Flex height="100%" alignItems="end" justifyContent="space-between" gap="size-25">
                        {chartData.slice(0, 50).map((point, index) => {
                            const height = (point.stepsCompleted / maxSteps) * 100;
                            return (
                                <View
                                    key={index}
                                    backgroundColor="blue-500"
                                    width="size-25"
                                    height={`${height}%`}
                                    borderRadius="small"
                                    position="relative"
                                    UNSAFE_style={{
                                        transition: 'all 0.3s ease',
                                        cursor: 'pointer',
                                        boxShadow: 'var(--spectrum-global-dimension-size-25) 0 var(--spectrum-global-dimension-size-50) rgba(0, 0, 0, 0.1)'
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
                        <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)', fontWeight: 500 }}>700</Text>
                        <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)', fontWeight: 500 }}>525</Text>
                        <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)', fontWeight: 500 }}>350</Text>
                        <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)', fontWeight: 500 }}>175</Text>
                        <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)', fontWeight: 500 }}>0</Text>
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

            {/* Chart Statistics */}
            <Grid columns="repeat(4, 1fr)" gap="size-200" marginTop="size-200">
                <View backgroundColor="blue-100" padding="size-150" borderRadius="medium">
                    <Flex direction="column" alignItems="center">
                        <Text UNSAFE_style={{ fontSize: '16px', fontWeight: 600, color: 'var(--spectrum-global-color-blue-600)' }}>
                            {maxSteps}
                        </Text>
                        <Text UNSAFE_style={{ fontSize: '11px' }}>Peak Steps</Text>
                    </Flex>
                </View>
                <View backgroundColor="green-100" padding="size-150" borderRadius="medium">
                    <Flex direction="column" alignItems="center">
                        <Text UNSAFE_style={{ fontSize: '16px', fontWeight: 600, color: 'var(--spectrum-global-color-green-600)' }}>
                            {Math.floor(chartData.reduce((sum, d) => sum + d.stepsCompleted, 0) / chartData.length)}
                        </Text>
                        <Text UNSAFE_style={{ fontSize: '11px' }}>Avg Steps</Text>
                    </Flex>
                </View>
                <View backgroundColor="orange-100" padding="size-150" borderRadius="medium">
                    <Flex direction="column" alignItems="center">
                        <Text UNSAFE_style={{ fontSize: '16px', fontWeight: 600, color: 'var(--spectrum-global-color-orange-600)' }}>
                            {chartData.length}
                        </Text>
                        <Text UNSAFE_style={{ fontSize: '11px' }}>Data Points</Text>
                    </Flex>
                </View>
                <View backgroundColor="purple-100" padding="size-150" borderRadius="medium">
                    <Flex direction="column" alignItems="center">
                        <Text UNSAFE_style={{ fontSize: '16px', fontWeight: 600, color: 'var(--spectrum-global-color-purple-600)' }}>
                            98.5%
                        </Text>
                        <Text UNSAFE_style={{ fontSize: '11px' }}>Completion Rate</Text>
                    </Flex>
                </View>
            </Grid>
        </View>
    );
};

export const RecentTestRuns: React.FC = () => {
    const [selectedOS, setSelectedOS] = useState<string[]>(['iOS', 'Android']);
    const [selectedOSVersions, setSelectedOSVersions] = useState<string[]>([]);
    const [selectedEnvironments, setSelectedEnvironments] = useState<string[]>(['production', 'stage']);
    const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['Browserstack', 'AWS', 'xInstrament', 'Local']);
    const [selectedSuite, setSelectedSuite] = useState('All');
    const [selectedTest, setSelectedTest] = useState('All');
    const [chartMode, setChartMode] = useState('completed-steps');

    return (
        <Flex direction="column" gap="size-300">
            {/* Header */}
            <Flex justifyContent="space-between" alignItems="center">
                <Heading level={1}>Recent Test Runs</Heading>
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

            {/* Chart */}
            <StepsCompletedChart />

            {/* Chart Controls */}
            <Flex justifyContent="end" alignItems="center" gap="size-200">
                <RadioGroup
                    value={chartMode}
                    onChange={setChartMode}
                    orientation="horizontal"
                    aria-label="Chart display mode"
                >
                    <Radio value="peak-memory">Peak Memory</Radio>
                    <Radio value="completed-steps">Completed Steps</Radio>
                </RadioGroup>
            </Flex>

            {/* Test Results Table */}
            <View
                backgroundColor="white"
                borderWidth="thin"
                borderColor="gray-300"
                borderRadius="medium"
                overflow="hidden"
            >
                {/* Scrollable Table Container */}
                <View
                    UNSAFE_style={{
                        overflowX: 'auto',
                        overflowY: 'hidden',
                        minWidth: '100%'
                    }}
                >
                    <View UNSAFE_style={{ minWidth: '1500px' }}>
                        {/* Table Header */}
                        <View
                            backgroundColor="gray-200"
                            padding="size-150"
                            borderBottomWidth="thin"
                            borderBottomColor="gray-300"
                        >
                            <Grid columns="150px 80px 80px 80px 80px 150px 80px 100px 80px 80px 150px 150px 100px 80px 150px" gap="size-100">
                                <Text><strong>Test</strong></Text>
                                <Text><strong>Steps Completed</strong></Text>
                                <Text><strong>Percent Complete</strong></Text>
                                <Text><strong>Peak Memory</strong></Text>
                                <Text><strong>Status</strong></Text>
                                <Text><strong>Device</strong></Text>
                                <Text><strong>Video Link</strong></Text>
                                <Text><strong>Start Duration</strong></Text>
                                <Text><strong>OS</strong></Text>
                                <Text><strong>XScript Branch</strong></Text>
                                <Text><strong>Endpoint</strong></Text>
                                <Text><strong>Suite</strong></Text>
                                <Text><strong>Test Environment</strong></Text>
                                <Text><strong>Record Build SHA</strong></Text>
                            </Grid>
                        </View>

                        {/* Table Rows */}
                        {recentTestRunsData.map((testRun, index) => (
                            <View
                                key={`${testRun.test}-${index}`}
                                padding="size-150"
                                backgroundColor={index % 2 === 0 ? 'gray-50' : 'white'}
                                borderBottomWidth={index < recentTestRunsData.length - 1 ? 'thin' : undefined}
                                borderBottomColor="gray-200"
                            >
                                <Grid columns="150px 80px 80px 80px 80px 150px 80px 100px 80px 80px 150px 150px 100px 80px 150px" gap="size-100" alignItems="center">
                                    <Text UNSAFE_style={{ fontSize: '12px', fontWeight: 500, color: 'var(--spectrum-global-color-blue-600)' }}>
                                        {testRun.test}
                                    </Text>
                                    <Text UNSAFE_style={{ fontSize: '12px' }}>{testRun.stepsCompleted}</Text>
                                    <Text UNSAFE_style={{ fontSize: '12px' }}>{testRun.percentComplete}</Text>
                                    <Text UNSAFE_style={{ fontSize: '12px' }}>{testRun.peakMemory}</Text>
                                    <StatusLight variant="positive">
                                        <CheckmarkCircle size="S" />
                                        {testRun.status}
                                    </StatusLight>
                                    <Text UNSAFE_style={{ fontSize: '11px' }}>{testRun.device}</Text>
                                    <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-blue-600)', textDecoration: 'underline' }}>
                                        {testRun.videoLink}
                                    </Text>
                                    <Text UNSAFE_style={{ fontSize: '12px' }}>
                                        {testRun.startTime}<br />
                                        {testRun.duration}
                                    </Text>
                                    <Text UNSAFE_style={{ fontSize: '12px' }}>{testRun.os}</Text>
                                    <Text UNSAFE_style={{ fontSize: '12px' }}>{testRun.xscriptBranch}</Text>
                                    <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-blue-600)' }}>
                                        {testRun.endpoint}
                                    </Text>
                                    <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-blue-600)', textDecoration: 'underline' }}>
                                        {testRun.suite}
                                    </Text>
                                    <Text UNSAFE_style={{ fontSize: '12px' }}>{testRun.testEnv}</Text>
                                    <Text UNSAFE_style={{ fontSize: '12px' }}>{testRun.recordBuildSHA}</Text>
                                </Grid>
                            </View>
                        ))}
                    </View>
                </View>
            </View>

            {/* AI Analysis */}
            <View
                backgroundColor="blue-100"
                borderWidth="thin"
                borderColor="blue-300"
                borderRadius="medium"
                padding="size-300"
            >
                <Heading level={3} marginBottom="size-200">🤖 Adobe AI Test Run Analysis</Heading>
                <Grid columns="repeat(2, 1fr)" gap="size-300">
                    <Flex direction="column" gap="size-150">
                        <Text><strong>• Performance Trends:</strong> Recent test runs showing 95% completion rate with consistent timing</Text>
                        <Text><strong>• Device Coverage:</strong> Galaxy S23 Ultra and Pixel devices performing optimally across all tests</Text>
                        <Text><strong>• Success Pattern:</strong> Deep-link-launch suite has 100% success rate over last 24 hours</Text>
                    </Flex>
                    <Flex direction="column" gap="size-150">
                        <Text><strong>• Memory Usage:</strong> All tests maintaining 0MB peak memory - excellent optimization</Text>
                        <Text><strong>• Execution Speed:</strong> Consistent 5-second duration across all test types</Text>
                        <Text><strong>• Recommendation:</strong> Consider expanding test coverage to include iOS devices for comparison</Text>
                    </Flex>
                </Grid>
            </View>
        </Flex>
    );
}; 