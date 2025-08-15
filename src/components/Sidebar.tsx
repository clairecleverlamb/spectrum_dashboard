import React from 'react';
import { View, Flex, Heading, ActionButton, Text, Divider } from '@adobe/react-spectrum';
import ChevronRight from '@spectrum-icons/workflow/ChevronRight';
import Alert from '@spectrum-icons/workflow/Alert';
import Data from '@spectrum-icons/workflow/Data';
import GraphBarVertical from '@spectrum-icons/workflow/GraphBarVertical';
import Clock from '@spectrum-icons/workflow/Clock';
import DeviceDesktop from '@spectrum-icons/workflow/DeviceDesktop';
import DataDownload from '@spectrum-icons/workflow/DataDownload';
import UserActivity from '@spectrum-icons/workflow/UserActivity';
import CheckmarkCircle from '@spectrum-icons/workflow/CheckmarkCircle';

interface SidebarProps {
    currentPage: string;
    onPageChange: (page: string) => void;
}

// XScript production navigation structure
const navigationItems = [
    { id: 'crash-rate', label: 'Crash Rate', icon: <Alert size="S" /> },
    { id: 'test-suites', label: 'All Suites / Tests', icon: <Data size="S" /> },
    { id: 'recent-suite-runs', label: 'Recent Suite Runs', icon: <GraphBarVertical size="S" /> },
    { id: 'recent-test-runs', label: 'Recent Test Runs', icon: <Clock size="S" /> },
    { id: 'memory-analysis', label: 'Memory Report', icon: <DataDownload size="S" /> },
    { id: 'memory-by-device', label: 'Memory Report by Device', icon: <DeviceDesktop size="S" /> },
    { id: 'latest-failures', label: 'Latest Failures', icon: <Alert size="S" /> },
    { id: 'crashes-failures-count', label: 'Crashes/Failures by Count', icon: <Alert size="S" /> },
    { id: 'test-queue', label: 'Test Queue Info', icon: <Clock size="S" /> },
    { id: 'health-report', label: 'Health Report', icon: <CheckmarkCircle size="S" /> },
    { id: 'pr-memory-usage', label: 'PR Test Memory Usage', icon: <UserActivity size="S" /> }
];

export const Sidebar: React.FC<SidebarProps> = ({ currentPage, onPageChange }) => {
    return (
        <View
            backgroundColor="gray-100"
            width="280px"
            UNSAFE_style={{
                borderRight: '1px solid var(--spectrum-global-color-gray-300)',
                position: 'fixed',
                left: 0,
                top: '64px', // Account for top navbar height (size-800 = 64px)
                bottom: 0,
                overflowY: 'auto',
                overflowX: 'hidden',
                zIndex: 1000
            }}
        >
            <Flex direction="column" gap="size-200" padding="size-200" UNSAFE_style={{ minHeight: '100%' }}>
                {/* XScript Logo Header */}
                <View
                    backgroundColor="gray-200"
                    padding="size-200"
                    borderRadius="medium"
                    marginBottom="size-300"
                >
                    <Flex alignItems="center" gap="size-150">
                        {/* XScript Logo */}
                        <View
                            width="size-600"
                            height="size-600"
                            backgroundColor="orange-600"
                            borderRadius="medium"
                            UNSAFE_style={{
                                background: 'linear-gradient(135deg, #ff8c00, #ffa500, #ffb347)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: 'bold',
                                color: 'white',
                                fontSize: '18px'
                            }}
                        >
                            X
                        </View>
                        <Heading level={3} UNSAFE_style={{ margin: 0, fontSize: '18px' }}>
                            XScript Reports
                        </Heading>
                    </Flex>
                </View>

                <Heading level={4} UNSAFE_style={{ color: 'var(--spectrum-global-color-gray-700)' }}>
                    Reports
                </Heading>

                {/* Navigation Items */}
                <Flex direction="column" gap="size-50">
                    {navigationItems.map((item) => (
                        <ActionButton
                            key={item.id}
                            onPress={() => onPageChange(item.id)}
                            isQuiet={currentPage !== item.id}
                            justifyContent="start"
                            width="100%"
                            UNSAFE_style={{
                                backgroundColor: currentPage === item.id ? 'var(--spectrum-global-color-blue-100)' : 'transparent',
                                color: currentPage === item.id ? 'var(--spectrum-global-color-blue-700)' : 'var(--spectrum-global-color-gray-800)',
                                textAlign: 'left',
                                fontWeight: currentPage === item.id ? 600 : 400
                            }}
                        >
                            <Flex alignItems="center" gap="size-100" width="100%">
                                {item.icon}
                                <Text UNSAFE_style={{ flex: 1, textAlign: 'left' }}>
                                    {item.label}
                                </Text>
                                {currentPage === item.id && <ChevronRight size="S" />}
                            </Flex>
                        </ActionButton>
                    ))}
                </Flex>

                <Divider />

                {/* Time Frame Section */}
                <View>
                    <Heading level={5} marginBottom="size-150">Time Frame</Heading>
                    <Flex direction="column" gap="size-100">
                        <Text UNSAFE_style={{ fontSize: '12px' }}>
                            <strong>Start:</strong> 06/30/2025
                        </Text>
                        <Text UNSAFE_style={{ fontSize: '12px' }}>
                            <strong>End:</strong> 07/08/2025
                        </Text>
                    </Flex>
                </View>

                <Divider />

                {/* Filter Status */}
                <View>
                    <Heading level={5} marginBottom="size-150">Current Filters</Heading>
                    <Flex direction="column" gap="size-75">
                        <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            ✓ iOS & Android
                        </Text>
                        <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            ✓ Production & Stage
                        </Text>
                        <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            ✓ All Platforms
                        </Text>
                    </Flex>
                </View>
            </Flex>
        </View>
    );
}; 