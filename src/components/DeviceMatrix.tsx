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
    ProgressBar,
    SearchField,
    ProgressCircle
} from '@adobe/react-spectrum';
import DeviceDesktop from '@spectrum-icons/workflow/DeviceDesktop';
import DevicePhone from '@spectrum-icons/workflow/DevicePhone';
import DeviceTablet from '@spectrum-icons/workflow/DeviceTablet';
import Refresh from '@spectrum-icons/workflow/Refresh';
import DataDownload from '@spectrum-icons/workflow/DataDownload';
import Settings from '@spectrum-icons/workflow/Settings';
import CheckmarkCircle from '@spectrum-icons/workflow/CheckmarkCircle';
import Alert from '@spectrum-icons/workflow/Alert';
import Clock from '@spectrum-icons/workflow/Clock';

import { mockDeviceMatrix, mockDashboardStats } from '../data/mockData';

const formatMemory = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
};

const formatTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
};

interface DeviceCardProps {
    device: any;
    onManage: (device: any) => void;
}

const DeviceCard: React.FC<DeviceCardProps> = ({ device, onManage }) => {
    const getDeviceIcon = () => {
        if (device.deviceName.includes('iPad')) return <DeviceTablet size="M" />;
        if (device.deviceName.includes('iPhone')) return <DevicePhone size="M" />;
        return <DeviceDesktop size="M" />;
    };

    const getStatusColor = () => {
        switch (device.status) {
            case 'online': return 'positive';
            case 'offline': return 'negative';
            case 'maintenance': return 'notice';
            default: return 'neutral';
        }
    };

    const getConnectivityBadge = () => {
        if (!device.connectivity) return null;
        const variant = device.connectivity === '5G' ? 'positive' : device.connectivity === 'WiFi' ? 'info' : 'neutral';
        return <Badge variant={variant as any}>{device.connectivity}</Badge>;
    };

    return (
        <View
            backgroundColor="gray-50"
            borderWidth="thin"
            borderColor={device.isActive ? "blue-300" : "gray-300"}
            borderRadius="medium"
            padding="size-300"
            UNSAFE_style={{
                boxShadow: device.isActive ? '0 0 0 2px var(--spectrum-global-color-blue-200)' : 'none'
            }}
        >
            <Flex direction="column" height="100%" gap="size-200">
                {/* Device Header */}
                <Flex justifyContent="space-between" alignItems="flex-start">
                    <Flex alignItems="center" gap="size-150">
                        {getDeviceIcon()}
                        <View>
                            <Text UNSAFE_style={{ fontWeight: 600, fontSize: '14px' }}>
                                {device.deviceName}
                            </Text>
                            <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                                {device.platform} {device.osVersion}
                            </Text>
                        </View>
                    </Flex>
                    <Flex alignItems="center" gap="size-100">
                        {getConnectivityBadge()}
                        <StatusLight variant={getStatusColor()}>
                            {device.status}
                        </StatusLight>
                    </Flex>
                </Flex>

                {/* Active Test */}
                {device.isActive && device.currentSuite && (
                    <View backgroundColor="blue-100" padding="size-150" borderRadius="medium">
                        <Flex alignItems="center" gap="size-100">
                            <ProgressCircle size="S" isIndeterminate />
                            <Text UNSAFE_style={{ fontSize: '12px', fontWeight: 500 }}>
                                Running: {device.currentSuite}
                            </Text>
                        </Flex>
                    </View>
                )}

                {/* Performance Metrics */}
                <Flex direction="column" gap="size-100" flex="1">
                    <Flex justifyContent="space-between" alignItems="center">
                        <Text UNSAFE_style={{ fontSize: '12px' }}>Pass Rate:</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', fontWeight: 500 }}>
                            {device.passRate.toFixed(1)}%
                        </Text>
                    </Flex>

                    <ProgressBar
                        value={device.passRate}
                        maxValue={100}
                        variant={device.passRate >= 95 ? "positive" : device.passRate >= 85 ? "notice" : "negative"}
                        size="S"
                    />

                    <Flex justifyContent="space-between" alignItems="center">
                        <Text UNSAFE_style={{ fontSize: '12px' }}>Tests Run:</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', fontWeight: 500 }}>
                            {device.totalTests}
                        </Text>
                    </Flex>

                    <Flex justifyContent="space-between" alignItems="center">
                        <Text UNSAFE_style={{ fontSize: '12px' }}>Avg Memory:</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', fontWeight: 500 }}>
                            {formatMemory(device.memoryAvg)}
                        </Text>
                    </Flex>

                    {device.batteryLevel && (
                        <Flex justifyContent="space-between" alignItems="center">
                            <Text UNSAFE_style={{ fontSize: '12px' }}>Battery:</Text>
                            <Text UNSAFE_style={{ fontSize: '12px', fontWeight: 500 }}>
                                {device.batteryLevel}%
                            </Text>
                        </Flex>
                    )}
                </Flex>

                {/* Last Activity */}
                <Flex justifyContent="space-between" alignItems="center">
                    <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)' }}>
                        {formatTime(device.lastActivity)}
                    </Text>
                    <ActionButton isQuiet size="S" onPress={() => onManage(device)}>
                        <Settings />
                    </ActionButton>
                </Flex>
            </Flex>
        </View>
    );
};

export const DeviceMatrix: React.FC = () => {
    const [platformFilter, setPlatformFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDevice, setSelectedDevice] = useState<any>(null);

    const filteredDevices = mockDeviceMatrix.filter(device => {
        const matchesPlatform = platformFilter === 'all' || device.platform === platformFilter;
        const matchesStatus = statusFilter === 'all' || device.status === statusFilter;
        const matchesSearch = searchQuery === '' ||
            device.deviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            device.platform.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesPlatform && matchesStatus && matchesSearch;
    });

    const deviceStats = {
        total: mockDeviceMatrix.length,
        online: mockDeviceMatrix.filter(d => d.status === 'online').length,
        offline: mockDeviceMatrix.filter(d => d.status === 'offline').length,
        active: mockDeviceMatrix.filter(d => d.isActive).length,
        maintenance: mockDeviceMatrix.filter(d => d.status === 'maintenance').length
    };

    const handleManageDevice = (device: any) => {
        setSelectedDevice(device);
        console.log('Managing device:', device.deviceName);
    };

    return (
        <Flex direction="column" gap="size-300">
            {/* Header with Controls */}
            <Flex justifyContent="space-between" alignItems="center">
                <Heading level={1}>Device Matrix</Heading>
                <Flex gap="size-200" alignItems="center">
                    <SearchField
                        placeholder="Search devices..."
                        value={searchQuery}
                        onChange={setSearchQuery}
                        width="size-2400"
                    />

                    <Picker
                        label="Platform"
                        selectedKey={platformFilter}
                        onSelectionChange={(key) => setPlatformFilter(key as string)}
                        width="size-1200"
                    >
                        <Item key="all">All Platforms</Item>
                        <Item key="iOS">iOS</Item>
                        <Item key="Android">Android</Item>
                    </Picker>

                    <Picker
                        label="Status"
                        selectedKey={statusFilter}
                        onSelectionChange={(key) => setStatusFilter(key as string)}
                        width="size-1200"
                    >
                        <Item key="all">All Status</Item>
                        <Item key="online">Online</Item>
                        <Item key="offline">Offline</Item>
                        <Item key="maintenance">Maintenance</Item>
                    </Picker>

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
            </Flex>

            {/* Device Statistics */}
            <Grid columns="repeat(5, 1fr)" gap="size-300">
                <View backgroundColor="gray-100" padding="size-200" borderRadius="medium">
                    <Flex direction="column" alignItems="center" gap="size-100">
                        <DeviceDesktop size="L" />
                        <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{deviceStats.total}</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Total Devices
                        </Text>
                    </Flex>
                </View>

                <View backgroundColor="green-100" padding="size-200" borderRadius="medium">
                    <Flex direction="column" alignItems="center" gap="size-100">
                        <CheckmarkCircle size="L" UNSAFE_style={{ color: 'var(--spectrum-global-color-green-600)' }} />
                        <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{deviceStats.online}</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Online
                        </Text>
                    </Flex>
                </View>

                <View backgroundColor="blue-100" padding="size-200" borderRadius="medium">
                    <Flex direction="column" alignItems="center" gap="size-100">
                        <ProgressCircle size="M" isIndeterminate />
                        <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{deviceStats.active}</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Active Testing
                        </Text>
                    </Flex>
                </View>

                <View backgroundColor="orange-100" padding="size-200" borderRadius="medium">
                    <Flex direction="column" alignItems="center" gap="size-100">
                        <Settings size="L" UNSAFE_style={{ color: 'var(--spectrum-global-color-orange-600)' }} />
                        <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{deviceStats.maintenance}</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Maintenance
                        </Text>
                    </Flex>
                </View>

                <View backgroundColor="red-100" padding="size-200" borderRadius="medium">
                    <Flex direction="column" alignItems="center" gap="size-100">
                        <Alert size="L" UNSAFE_style={{ color: 'var(--spectrum-global-color-red-600)' }} />
                        <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{deviceStats.offline}</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Offline
                        </Text>
                    </Flex>
                </View>
            </Grid>

            {/* Device Grid */}
            <View>
                <Flex justifyContent="space-between" alignItems="center" marginBottom="size-200">
                    <Heading level={3}>Device Status</Heading>
                    <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                        {filteredDevices.length} of {mockDeviceMatrix.length} devices shown
                    </Text>
                </Flex>

                <Grid columns="repeat(auto-fill, minmax(300px, 1fr))" gap="size-300">
                    {filteredDevices.map((device) => (
                        <DeviceCard
                            key={device.id}
                            device={device}
                            onManage={handleManageDevice}
                        />
                    ))}
                </Grid>
            </View>

            {/* AI Insights */}
            <View
                backgroundColor="blue-100"
                borderWidth="thin"
                borderColor="blue-300"
                borderRadius="medium"
                padding="size-300"
            >
                <Heading level={3} marginBottom="size-200">🤖 Adobe AI Device Insights</Heading>
                <Grid columns="repeat(2, 1fr)" gap="size-300">
                    <Flex direction="column" gap="size-150">
                        <Text><strong>• Performance Alert:</strong> Samsung Galaxy Tab S9 offline for 12+ hours - schedule maintenance check.</Text>
                        <Text><strong>• Optimization:</strong> iPhone 15 Pro showing 94.2% pass rate - excellent performance, consider using for critical tests.</Text>
                        <Text><strong>• Resource Usage:</strong> iPad Pro using 768MB average memory - within normal range for tablet testing.</Text>
                    </Flex>
                    <Flex direction="column" gap="size-150">
                        <Text><strong>• Battery Management:</strong> Google Pixel 8 at 76% battery - recommend charging during next break.</Text>
                        <Text><strong>• Network Status:</strong> 5 devices on 5G, 2 on WiFi - excellent connectivity coverage.</Text>
                        <Text><strong>• Test Distribution:</strong> 2 active tests running - good utilization of available devices.</Text>
                    </Flex>
                </Grid>
            </View>
        </Flex>
    );
}; 