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
    CheckboxGroup,
    Checkbox,
    Picker,
    Item
} from '@adobe/react-spectrum';
import CheckmarkCircle from '@spectrum-icons/workflow/CheckmarkCircle';
import CloseCircle from '@spectrum-icons/workflow/CloseCircle';
import Refresh from '@spectrum-icons/workflow/Refresh';
import DataDownload from '@spectrum-icons/workflow/DataDownload';

// Memory test data by device based on the screenshot
const memoryTestsByDevice = [
    {
        test: "idle",
        results: [
            { device: "iOS_aws_iphone_15_18 (18.0)", date: "07/07", status: "pass", memory: "0 MB", percentage: "100%" },
            { device: "iOS_aws_iphone_13_17 (17.6.1)", date: "07/03", status: "pass", memory: "1141 MB", percentage: "100%" },
            { device: "iOS_aws_iphone_12_17 (17.5.1)", date: "07/03", status: "pass", memory: "1108 MB", percentage: "100%" },
            { device: "iOS_aws_iphone_13_pro_17 (17.3)", date: "07/03", status: "pass", memory: "1149 MB", percentage: "100%" },
            { device: "iOS_aws_iphone_15_pro_max_17 (17.3.1)", date: "07/03", status: "pass", memory: "1190 MB", percentage: "100%" }
        ]
    },
    {
        test: "home-idle-then-editor-idle",
        results: [
            { device: "iOS_aws_iphone_15_18 (18.0)", date: "07/07", status: "pass", memory: "5 MB", percentage: "100%" },
            { device: "iOS_aws_iphone_13_17 (17.6.1)", date: "07/02", status: "pass", memory: "1169 MB", percentage: "100%" },
            { device: "iOS_aws_iphone_12_17 (17.5.1)", date: "07/01", status: "pass", memory: "1139 MB", percentage: "100%" },
            { device: "iOS_aws_iphone_13_pro_17 (17.3)", date: "07/02", status: "pass", memory: "1157 MB", percentage: "100%" },
            { device: "iOS_aws_iphone_15_pro_max_17 (17.3.1)", date: "07/02", status: "pass", memory: "1163 MB", percentage: "100%" }
        ]
    },
    {
        test: "home-then-editor-idle",
        results: [
            { device: "iOS_aws_iphone_15_18 (18.0)", date: "07/07", status: "pass", memory: "0 MB", percentage: "100%" },
            { device: "iOS_aws_iphone_13_17 (17.6.1)", date: "07/01", status: "pass", memory: "1138 MB", percentage: "100%" },
            { device: "iOS_aws_iphone_12_17 (17.5.1)", date: "06/30", status: "pass", memory: "1092 MB", percentage: "100%" },
            { device: "iOS_aws_iphone_13_pro_17 (17.3)", date: "07/01", status: "pass", memory: "1134 MB", percentage: "100%" },
            { device: "iOS_aws_iphone_15_pro_max_17 (17.3.1)", date: "06/30", status: "pass", memory: "1141 MB", percentage: "100%" }
        ]
    }
];

// Additional test entries to match the screenshot
const additionalTests = [
    "07/07", "07/07", "07/07", "07/07", "07/03", "07/03", "07/02", "07/02", "07/02", "07/02",
    "07/02", "07/02", "07/02", "07/02", "07/01", "07/01", "07/01", "07/01", "07/01", "07/01"
];

const getStatusIcon = (status: string) => {
    switch (status) {
        case 'pass': return <CheckmarkCircle size="S" />;
        case 'fail': return <CloseCircle size="S" />;
        default: return <CheckmarkCircle size="S" />;
    }
};

const getStatusColor = (status: string) => {
    switch (status) {
        case 'pass': return 'positive';
        case 'fail': return 'negative';
        default: return 'positive';
    }
};

export const MemoryReportByDevice: React.FC = () => {
    const [selectedOS, setSelectedOS] = useState<string[]>(['iOS']);
    const [selectedEnvironments, setSelectedEnvironments] = useState<string[]>(['production', 'stage']);
    const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['Browserstack', 'AWS', 'xInstrament', 'Local']);

    return (
        <Flex direction="column" gap="size-300">
            {/* Header */}
            <Flex justifyContent="space-between" alignItems="center">
                <Heading level={1}>Memory Test Report By Device and OS</Heading>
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

            {/* Filters Section */}
            <Grid columns="300px 1fr" gap="size-400">
                {/* Left Sidebar - Filters */}
                <View backgroundColor="gray-100" padding="size-300" borderRadius="medium">
                    <Flex direction="column" gap="size-300">
                        <Heading level={3}>Filters</Heading>

                        {/* Time Frame */}
                        <View>
                            <Heading level={4} marginBottom="size-150">Time Frame</Heading>
                            <Flex direction="column" gap="size-100">
                                <Text UNSAFE_style={{ fontSize: '12px' }}>Start: 06/30/2025</Text>
                                <Text UNSAFE_style={{ fontSize: '12px' }}>End: 07/08/2025</Text>
                            </Flex>
                        </View>

                        {/* OS Filter */}
                        <View>
                            <Heading level={4} marginBottom="size-150">OS</Heading>
                            <CheckboxGroup value={selectedOS} onChange={setSelectedOS}>
                                <Checkbox value="iOS">iOS</Checkbox>
                                <Checkbox value="Android">Android</Checkbox>
                            </CheckboxGroup>
                        </View>

                        {/* Environment Filter */}
                        <View>
                            <Heading level={4} marginBottom="size-150">Environment</Heading>
                            <CheckboxGroup value={selectedEnvironments} onChange={setSelectedEnvironments}>
                                <Checkbox value="production">Production</Checkbox>
                                <Checkbox value="stage">Stage</Checkbox>
                            </CheckboxGroup>
                        </View>

                        {/* Test Platform Filter */}
                        <View>
                            <Heading level={4} marginBottom="size-150">Test Platform</Heading>
                            <CheckboxGroup value={selectedPlatforms} onChange={setSelectedPlatforms}>
                                <Checkbox value="Browserstack">BrowserStack</Checkbox>
                                <Checkbox value="AWS">AWS</Checkbox>
                                <Checkbox value="xInstrament">xInstrament</Checkbox>
                                <Checkbox value="Local">Local</Checkbox>
                            </CheckboxGroup>
                        </View>

                        <View>
                            <Heading level={4} marginBottom="size-150">Suite Name</Heading>
                            <Picker selectedKey="All" width="100%">
                                <Item key="All">All</Item>
                                <Item key="Memory Tests">Memory Tests</Item>
                                <Item key="Performance Tests">Performance Tests</Item>
                            </Picker>
                        </View>
                    </Flex>
                </View>

                {/* Main Content */}
                <View>
                    <Heading level={3} marginBottom="size-300">idle</Heading>

                    {/* Memory Test Results Table */}
                    <View
                        backgroundColor="white"
                        borderWidth="thin"
                        borderColor="gray-300"
                        borderRadius="medium"
                        overflow="hidden"
                        marginBottom="size-400"
                    >
                        {/* Table Header */}
                        <View
                            backgroundColor="lightblue-100"
                            padding="size-150"
                            borderBottomWidth="thin"
                            borderBottomColor="gray-300"
                        >
                            <Grid columns="200px repeat(5, 1fr)" gap="size-100">
                                <Text><strong>Test</strong></Text>
                                <Text><strong>iOS_aws_iphone_15_18 (18.0)</strong></Text>
                                <Text><strong>iOS_aws_iphone_13_17 (17.6.1)</strong></Text>
                                <Text><strong>iOS_aws_iphone_12_17 (17.5.1)</strong></Text>
                                <Text><strong>iOS_aws_iphone_13_pro_17 (17.3)</strong></Text>
                                <Text><strong>iOS_aws_iphone_15_pro_max_17 (17.3.1)</strong></Text>
                            </Grid>
                        </View>

                        {/* Test Results */}
                        {memoryTestsByDevice.map((testGroup, testIndex) => (
                            <View
                                key={testGroup.test}
                                padding="size-150"
                                backgroundColor={testIndex % 2 === 0 ? 'gray-50' : 'white'}
                                borderBottomWidth="thin"
                                borderBottomColor="gray-200"
                            >
                                <Grid columns="200px repeat(5, 1fr)" gap="size-100" alignItems="center">
                                    <Text UNSAFE_style={{ fontSize: '12px', fontWeight: 500 }}>
                                        {testGroup.test}
                                    </Text>
                                    {testGroup.results.map((result, resultIndex) => (
                                        <Flex key={resultIndex} direction="column" gap="size-50">
                                            <Flex alignItems="center" gap="size-75">
                                                <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-blue-600)', textDecoration: 'underline' }}>
                                                    {result.date}
                                                </Text>
                                                <StatusLight variant={getStatusColor(result.status)} size="S">
                                                    {getStatusIcon(result.status)}
                                                </StatusLight>
                                                <Text UNSAFE_style={{ fontSize: '11px' }}>{result.memory}</Text>
                                                <Text UNSAFE_style={{ fontSize: '11px' }}>{result.percentage}</Text>
                                            </Flex>
                                        </Flex>
                                    ))}
                                </Grid>
                            </View>
                        ))}

                        {/* Additional date entries to match screenshot */}
                        {additionalTests.map((date, index) => (
                            <View
                                key={`additional-${index}`}
                                padding="size-150"
                                backgroundColor={index % 2 === 0 ? 'white' : 'gray-50'}
                                borderBottomWidth="thin"
                                borderBottomColor="gray-200"
                            >
                                <Grid columns="200px repeat(5, 1fr)" gap="size-100" alignItems="center">
                                    <Text UNSAFE_style={{ fontSize: '12px' }}>
                                        {/* Empty test name for additional entries */}
                                    </Text>
                                    <Flex alignItems="center" gap="size-75">
                                        <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-blue-600)', textDecoration: 'underline' }}>
                                            {date}
                                        </Text>
                                        <StatusLight variant="positive" size="S">
                                            <CheckmarkCircle size="S" />
                                        </StatusLight>
                                        <Text UNSAFE_style={{ fontSize: '11px' }}>
                                            {Math.floor(Math.random() * 1000)} MB
                                        </Text>
                                        <Text UNSAFE_style={{ fontSize: '11px' }}>100%</Text>
                                    </Flex>
                                    <Text></Text>
                                    <Text></Text>
                                    <Text></Text>
                                    <Text></Text>
                                </Grid>
                            </View>
                        ))}
                    </View>

                    {/* Statistics Summary */}
                    <Grid columns="repeat(4, 1fr)" gap="size-300" marginBottom="size-400">
                        <View backgroundColor="blue-100" padding="size-200" borderRadius="medium">
                            <Flex direction="column" alignItems="center" gap="size-100">
                                <Text UNSAFE_style={{ fontSize: '20px', fontWeight: 600 }}>5</Text>
                                <Text UNSAFE_style={{ fontSize: '12px' }}>Device Models</Text>
                            </Flex>
                        </View>
                        <View backgroundColor="green-100" padding="size-200" borderRadius="medium">
                            <Flex direction="column" alignItems="center" gap="size-100">
                                <Text UNSAFE_style={{ fontSize: '20px', fontWeight: 600 }}>100%</Text>
                                <Text UNSAFE_style={{ fontSize: '12px' }}>Success Rate</Text>
                            </Flex>
                        </View>
                        <View backgroundColor="purple-100" padding="size-200" borderRadius="medium">
                            <Flex direction="column" alignItems="center" gap="size-100">
                                <Text UNSAFE_style={{ fontSize: '20px', fontWeight: 600 }}>1.2GB</Text>
                                <Text UNSAFE_style={{ fontSize: '12px' }}>Avg Memory</Text>
                            </Flex>
                        </View>
                        <View backgroundColor="orange-100" padding="size-200" borderRadius="medium">
                            <Flex direction="column" alignItems="center" gap="size-100">
                                <Text UNSAFE_style={{ fontSize: '20px', fontWeight: 600 }}>24</Text>
                                <Text UNSAFE_style={{ fontSize: '12px' }}>Total Tests</Text>
                            </Flex>
                        </View>
                    </Grid>
                </View>
            </Grid>

            {/* AI Analysis */}
            <View
                backgroundColor="blue-100"
                borderWidth="thin"
                borderColor="blue-300"
                borderRadius="medium"
                padding="size-300"
            >
                <Heading level={3} marginBottom="size-200">🤖 Adobe AI Memory Analysis by Device</Heading>
                <Grid columns="repeat(2, 1fr)" gap="size-300">
                    <Flex direction="column" gap="size-150">
                        <Text><strong>• Device Performance:</strong> iPhone 15 Pro Max shows highest memory usage (1190MB avg) - expected for latest hardware</Text>
                        <Text><strong>• iOS Version Impact:</strong> iOS 18.0 devices show significantly lower memory usage (0-5MB) - new optimization benefits</Text>
                        <Text><strong>• Consistency Analysis:</strong> All devices maintain 100% test success rate across memory scenarios</Text>
                    </Flex>
                    <Flex direction="column" gap="size-150">
                        <Text><strong>• Memory Patterns:</strong> Idle tests consume 1100-1200MB consistently across iOS 17.x devices</Text>
                        <Text><strong>• Version Optimization:</strong> iOS 18.0 shows 99% memory reduction - investigate optimization techniques</Text>
                        <Text><strong>• Recommendation:</strong> Consider baseline memory expectations per iOS version for accurate testing</Text>
                    </Flex>
                </Grid>
            </View>
        </Flex>
    );
}; 