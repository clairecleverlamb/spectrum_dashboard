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
    Picker,
    Item
} from '@adobe/react-spectrum';
import Refresh from '@spectrum-icons/workflow/Refresh';
import DataDownload from '@spectrum-icons/workflow/DataDownload';
import Settings from '@spectrum-icons/workflow/Settings';
import Star from '@spectrum-icons/workflow/Star';
import Alert from '@spectrum-icons/workflow/Alert';

// Health category definitions matching the original HealthReport.js
const CollateType = {
    crashRate: "cr",
    failRate: "fr",
    completeRate: "tr",
    deepLinkLaunch: "dll",
    deepLinkAlreadyOpen: 'dlo',
};

interface HealthCategory {
    id: string;
    name: string;
    label: string;
    prodThreshold: number;
    stageThreshold: number;
    errorMessage: string;
    prodValue?: number;
    stageValue?: number;
    prodHealth?: boolean;
    stageHealth?: boolean;
}

// Generate realistic test data for health categories
const generateHealthData = (environment: 'Production' | 'Stage') => {
    const isProd = environment === 'Production';

    return {
        [CollateType.crashRate]: {
            value: isProd ? Math.random() * 2 + 0.5 : Math.random() * 4 + 1,
            trend: Array.from({ length: 14 }, (_, i) => ({
                day: Date.now() - (13 - i) * 86400000,
                value: isProd ? Math.random() * 3 + 0.2 : Math.random() * 5 + 0.5,
                success: Math.floor(Math.random() * 100) + 200,
                crash: Math.floor(Math.random() * 10) + 1
            }))
        },
        [CollateType.failRate]: {
            value: isProd ? Math.random() * 3 + 1 : Math.random() * 6 + 2,
            trend: Array.from({ length: 14 }, (_, i) => ({
                day: Date.now() - (13 - i) * 86400000,
                value: isProd ? Math.random() * 4 + 0.5 : Math.random() * 7 + 1,
                success: Math.floor(Math.random() * 150) + 180,
                failed: Math.floor(Math.random() * 15) + 2
            }))
        },
        [CollateType.completeRate]: {
            value: isProd ? Math.floor(Math.random() * 30) + 60 : Math.floor(Math.random() * 20) + 15,
            trend: Array.from({ length: 14 }, (_, i) => ({
                day: Date.now() - (13 - i) * 86400000,
                value: isProd ? Math.floor(Math.random() * 40) + 50 : Math.floor(Math.random() * 25) + 10
            }))
        },
        [CollateType.deepLinkLaunch]: {
            value: Math.floor(Math.random() * 3),
            trend: Array.from({ length: 14 }, (_, i) => ({
                day: Date.now() - (13 - i) * 86400000,
                success: Math.floor(Math.random() * 5) + 2,
                failed: Math.floor(Math.random() * 2)
            }))
        },
        [CollateType.deepLinkAlreadyOpen]: {
            value: Math.floor(Math.random() * 2),
            trend: Array.from({ length: 14 }, (_, i) => ({
                day: Date.now() - (13 - i) * 86400000,
                success: Math.floor(Math.random() * 4) + 3,
                failed: Math.floor(Math.random() * 1)
            }))
        }
    };
};

// Chart component for health metrics
const HealthChart: React.FC<{
    data: any[];
    title: string;
    category: string;
    height?: number;
}> = ({ data, title, category, height = 200 }) => {
    if (!data.length) return null;

    const chartWidth = 280;
    const chartHeight = height - 60;
    const padding = 30;

    let maxValue = 0;
    let points: Array<{ x: number; y: number; original: any }> = [];

    if (category === CollateType.completeRate) {
        maxValue = Math.max(...data.map(d => d.value), 100);
        points = data.map((point, index) => {
            const x = padding + (index / (data.length - 1)) * (chartWidth - 2 * padding);
            const y = padding + (1 - point.value / maxValue) * (chartHeight - 2 * padding);
            return { x, y, original: point };
        });
    } else if (category === CollateType.crashRate || category === CollateType.failRate) {
        maxValue = Math.max(...data.map(d => d.value), 10);
        points = data.map((point, index) => {
            const x = padding + (index / (data.length - 1)) * (chartWidth - 2 * padding);
            const y = padding + (1 - point.value / maxValue) * (chartHeight - 2 * padding);
            return { x, y, original: point };
        });
    } else {
        // Deep link categories
        maxValue = Math.max(...data.map(d => d.success + d.failed), 10);
        points = data.map((point, index) => {
            const x = padding + (index / (data.length - 1)) * (chartWidth - 2 * padding);
            const y = padding + (1 - point.success / maxValue) * (chartHeight - 2 * padding);
            return { x, y, original: point };
        });
    }

    const pathD = `M ${points.map(p => `${p.x},${p.y}`).join(' L ')}`;

    const getStrokeColor = () => {
        switch (category) {
            case CollateType.crashRate:
            case CollateType.failRate:
                return '#ef4444'; // Red for crash/fail rates
            case CollateType.completeRate:
                return '#10b981'; // Green for completion
            default:
                return '#3b82f6'; // Blue for deep links
        }
    };

    return (
        <View
            height={`${height}px`}
            UNSAFE_style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                borderRadius: '8px',
                border: '1px solid #e1e5e9',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            <Flex direction="column" height="100%">
                <View padding="size-100">
                    <Text UNSAFE_style={{
                        fontSize: '12px',
                        fontWeight: 600,
                        color: '#2c3e50',
                        textAlign: 'center'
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
                                opacity="0.4"
                            />
                        ))}

                        {/* Chart path */}
                        <path
                            d={pathD}
                            fill="none"
                            stroke={getStrokeColor()}
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />

                        {/* Data points */}
                        {points.map((point, index) => (
                            <circle
                                key={index}
                                cx={point.x}
                                cy={point.y}
                                r="3"
                                fill={getStrokeColor()}
                                stroke="#ffffff"
                                strokeWidth="2"
                            />
                        ))}
                    </svg>
                </View>
            </Flex>
        </View>
    );
};

// Health indicator component
const HealthIndicator: React.FC<{
    isHealthy: boolean;
    category: HealthCategory;
}> = ({ isHealthy, category }) => {
    return (
        <View
            UNSAFE_style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '12px',
                borderRadius: '8px',
                background: isHealthy ?
                    'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)' :
                    'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
                border: isHealthy ? '1px solid #10b981' : '1px solid #ef4444'
            }}
        >
            {isHealthy ? (
                <Star size="M" UNSAFE_style={{ color: '#059669' }} />
            ) : (
                <Alert size="M" UNSAFE_style={{ color: '#dc2626' }} />
            )}
            {!isHealthy && (
                <Text UNSAFE_style={{
                    fontSize: '10px',
                    color: '#dc2626',
                    textAlign: 'center',
                    marginTop: '4px',
                    lineHeight: '1.2'
                }}>
                    {category.errorMessage}
                </Text>
            )}
        </View>
    );
};

export const HealthReport: React.FC = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [selectedPeriod, setSelectedPeriod] = useState('30d');
    const [healthData, setHealthData] = useState<any>({});

    // Health categories with thresholds matching original HealthReport.js
    const healthCategories: HealthCategory[] = [
        {
            id: CollateType.deepLinkLaunch,
            name: 'deepLinkLaunch',
            label: 'Deep Link<br />(Launch App)',
            prodThreshold: 0,
            stageThreshold: 0,
            errorMessage: 'Failure in Deep Link Tests'
        },
        {
            id: CollateType.deepLinkAlreadyOpen,
            name: 'deepLinkAlreadyOpen',
            label: 'Deep Link<br />(App is open)',
            prodThreshold: 0,
            stageThreshold: 0,
            errorMessage: 'Failure in Deep Link Tests'
        },
        {
            id: CollateType.crashRate,
            name: 'crashRate',
            label: 'Crash Rate',
            prodThreshold: 0,
            stageThreshold: 0,
            errorMessage: 'Unexpected rise in the crash rate'
        },
        {
            id: CollateType.failRate,
            name: 'failRate',
            label: 'Fail Rate',
            prodThreshold: 0,
            stageThreshold: 0,
            errorMessage: 'Unexpected rise in failure rate'
        },
        {
            id: CollateType.completeRate,
            name: 'completeRate',
            label: 'Number of Tests Completed',
            prodThreshold: 50,
            stageThreshold: 10,
            errorMessage: 'Not enough tests run!'
        }
    ];

    useEffect(() => {
        loadHealthData();
    }, [selectedPeriod]);

    const loadHealthData = () => {
        setIsLoading(true);

        // Simulate loading time
        setTimeout(() => {
            const prodData = generateHealthData('Production');
            const stageData = generateHealthData('Stage');

            setHealthData({
                Production: prodData,
                Stage: stageData
            });
            setIsLoading(false);
        }, 1000);
    };

    const handleRefresh = () => {
        loadHealthData();
    };

    const checkHealth = (category: HealthCategory, environment: 'Production' | 'Stage'): boolean => {
        if (!healthData[environment]) return true;

        const data = healthData[environment][category.id];
        if (!data) return true;

        const threshold = environment === 'Production' ? category.prodThreshold : category.stageThreshold;

        switch (category.id) {
            case CollateType.completeRate:
                return data.value >= threshold;
            case CollateType.deepLinkLaunch:
            case CollateType.deepLinkAlreadyOpen:
                // Check if last data point has no failures
                if (data.trend.length > 0) {
                    const lastPoint = data.trend[data.trend.length - 1];
                    return lastPoint.failed === 0 && lastPoint.success > 0;
                }
                return true;
            case CollateType.crashRate:
            case CollateType.failRate:
                // For crash/fail rates, lower is better (threshold of 0 means any rate is monitored)
                return data.value <= 5; // Arbitrary threshold for demo
            default:
                return true;
        }
    };

    const getCurrentValue = (category: HealthCategory, environment: 'Production' | 'Stage'): string => {
        if (!healthData[environment]) return 'Loading...';

        const data = healthData[environment][category.id];
        if (!data) return 'No data';

        switch (category.id) {
            case CollateType.completeRate:
                return data.value.toString();
            case CollateType.crashRate:
            case CollateType.failRate:
                return `${data.value.toFixed(1)}%`;
            case CollateType.deepLinkLaunch:
            case CollateType.deepLinkAlreadyOpen:
                if (data.trend.length > 0) {
                    const lastPoint = data.trend[data.trend.length - 1];
                    return `${lastPoint.success}/${lastPoint.success + lastPoint.failed}`;
                }
                return '0/0';
            default:
                return 'N/A';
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
                    Health Report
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

            {/* Time Period Selector */}
            <Well UNSAFE_style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                border: '1px solid #e1e5e9',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                marginBottom: '24px'
            }}>
                <Flex justifyContent="space-between" alignItems="center">
                    <Text UNSAFE_style={{ fontSize: '16px', fontWeight: 600 }}>
                        System Health Overview
                    </Text>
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
            </Well>

            {/* Health Status Table */}
            <Well UNSAFE_style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                border: '1px solid #e1e5e9',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                marginBottom: '24px'
            }}>
                {isLoading ? (
                    <Flex justifyContent="center" alignItems="center" height="400px">
                        <ProgressBar isIndeterminate aria-label="Loading health data" />
                    </Flex>
                ) : (
                    <TableView aria-label="Health status data">
                        <TableHeader>
                            <Column key="category">Category</Column>
                            <Column key="prodHealth">Health</Column>
                            <Column key="prodValue">Production</Column>
                            <Column key="stageHealth">Health</Column>
                            <Column key="stageValue">Stage</Column>
                        </TableHeader>
                        <TableBody>
                            {healthCategories.map((category) => {
                                const prodHealthy = checkHealth(category, 'Production');
                                const stageHealthy = checkHealth(category, 'Stage');

                                return (
                                    <Row key={category.id}>
                                        <Cell>
                                            <Text UNSAFE_style={{
                                                fontWeight: 600,
                                                fontSize: '14px'
                                            }}>
                                                {category.label.replace('<br />', ' ')}
                                            </Text>
                                        </Cell>
                                        <Cell>
                                            <HealthIndicator
                                                isHealthy={prodHealthy}
                                                category={category}
                                            />
                                        </Cell>
                                        <Cell>
                                            <Text UNSAFE_style={{ fontWeight: 500 }}>
                                                {getCurrentValue(category, 'Production')}
                                            </Text>
                                        </Cell>
                                        <Cell>
                                            <HealthIndicator
                                                isHealthy={stageHealthy}
                                                category={category}
                                            />
                                        </Cell>
                                        <Cell>
                                            <Text UNSAFE_style={{ fontWeight: 500 }}>
                                                {getCurrentValue(category, 'Stage')}
                                            </Text>
                                        </Cell>
                                    </Row>
                                );
                            })}
                        </TableBody>
                    </TableView>
                )}
            </Well>

            {/* Charts Grid */}
            {!isLoading && (
                <Grid columns="repeat(auto-fit, minmax(300px, 1fr))" gap="size-300">
                    {healthCategories.map((category) => (
                        <Grid key={category.id} columns="1fr 1fr" gap="size-200">
                            <HealthChart
                                data={healthData.Production?.[category.id]?.trend || []}
                                title={`${category.label.replace('<br />', ' ')} - Production`}
                                category={category.id}
                                height={200}
                            />
                            <HealthChart
                                data={healthData.Stage?.[category.id]?.trend || []}
                                title={`${category.label.replace('<br />', ' ')} - Stage`}
                                category={category.id}
                                height={200}
                            />
                        </Grid>
                    ))}
                </Grid>
            )}
        </View>
    );
}; 