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
    Button
} from '@adobe/react-spectrum';
import Alert from '@spectrum-icons/workflow/Alert';
import CheckmarkCircle from '@spectrum-icons/workflow/CheckmarkCircle';
import CloseCircle from '@spectrum-icons/workflow/CloseCircle';
import Refresh from '@spectrum-icons/workflow/Refresh';
import DataDownload from '@spectrum-icons/workflow/DataDownload';
import User from '@spectrum-icons/workflow/User';

import { mockAlerts } from '../data/mockData';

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

interface AlertCardProps {
    alert: any;
    onAcknowledge: (alertId: string) => void;
    onAssign: (alertId: string) => void;
}

const AlertCard: React.FC<AlertCardProps> = ({ alert, onAcknowledge, onAssign }) => {
    const getSeverityColor = () => {
        switch (alert.severity) {
            case 'high': return 'negative';
            case 'medium': return 'notice';
            case 'low': return 'neutral';
            default: return 'info';
        }
    };

    const getSeverityIcon = () => {
        switch (alert.severity) {
            case 'high': return <CloseCircle size="S" />;
            case 'medium': return <Alert size="S" />;
            default: return <CheckmarkCircle size="S" />;
        }
    };

    return (
        <View
            backgroundColor="gray-50"
            borderWidth="thin"
            borderColor="gray-300"
            borderRadius="medium"
            padding="size-300"
            marginBottom="size-200"
        >
            <Flex direction="column" gap="size-200">
                {/* Alert Header */}
                <Flex justifyContent="space-between" alignItems="flex-start">
                    <Flex direction="column" gap="size-100" flex="1">
                        <Flex alignItems="center" gap="size-150">
                            <StatusLight variant={getSeverityColor()}>
                                {getSeverityIcon()}
                                {alert.severity}
                            </StatusLight>
                            <Badge variant="info">{alert.type}</Badge>
                            <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                                {formatTime(alert.timestamp)}
                            </Text>
                        </Flex>
                        <Heading level={4} UNSAFE_style={{ margin: 0 }}>
                            {alert.title}
                        </Heading>
                        <Text>{alert.message}</Text>
                    </Flex>

                    <ButtonGroup>
                        {!alert.acknowledged && (
                            <ActionButton size="S" onPress={() => onAcknowledge(alert.id)}>
                                <CheckmarkCircle />
                                <Text>Acknowledge</Text>
                            </ActionButton>
                        )}
                        <ActionButton size="S" onPress={() => onAssign(alert.id)}>
                            <User />
                            <Text>Assign</Text>
                        </ActionButton>
                    </ButtonGroup>
                </Flex>

                {/* Alert Details */}
                {alert.affected && (
                    <View backgroundColor="gray-100" padding="size-150" borderRadius="medium">
                        <Text UNSAFE_style={{ fontSize: '12px', fontWeight: 500 }}>Affected:</Text>
                        {alert.affected.suites && (
                            <Text UNSAFE_style={{ fontSize: '12px' }}>
                                Suites: {alert.affected.suites.join(', ')}
                            </Text>
                        )}
                        {alert.affected.devices && (
                            <Text UNSAFE_style={{ fontSize: '12px' }}>
                                Devices: {alert.affected.devices.join(', ')}
                            </Text>
                        )}
                        {alert.affected.tests && (
                            <Text UNSAFE_style={{ fontSize: '12px' }}>
                                Tests affected: {alert.affected.tests}
                            </Text>
                        )}
                    </View>
                )}

                {/* Metrics */}
                {alert.metrics && (
                    <Grid columns="repeat(auto-fit, minmax(150px, 1fr))" gap="size-150">
                        {Object.entries(alert.metrics).map(([key, value]) => (
                            <Flex key={key} justifyContent="space-between" alignItems="center">
                                <Text UNSAFE_style={{ fontSize: '12px' }}>{key}:</Text>
                                <Text UNSAFE_style={{ fontSize: '12px', fontWeight: 500 }}>
                                    {String(value)}
                                </Text>
                            </Flex>
                        ))}
                    </Grid>
                )}

                {/* Status and Assignment */}
                <Flex justifyContent="space-between" alignItems="center">
                    <StatusLight variant={alert.acknowledged ? 'positive' : 'negative'}>
                        {alert.status}
                    </StatusLight>
                    {alert.assignee && (
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Assigned to: {alert.assignee}
                        </Text>
                    )}
                </Flex>
            </Flex>
        </View>
    );
};

export const AlertsPanel: React.FC = () => {
    const [severityFilter, setSeverityFilter] = useState('all');
    const [typeFilter, setTypeFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [alerts, setAlerts] = useState(mockAlerts);

    const filteredAlerts = alerts.filter(alert => {
        const matchesSeverity = severityFilter === 'all' || alert.severity === severityFilter;
        const matchesType = typeFilter === 'all' || alert.type === typeFilter;
        const matchesSearch = searchQuery === '' ||
            alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            alert.message.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesSeverity && matchesType && matchesSearch;
    });

    const alertStats = {
        total: alerts.length,
        high: alerts.filter(a => a.severity === 'high').length,
        medium: alerts.filter(a => a.severity === 'medium').length,
        low: alerts.filter(a => a.severity === 'low').length,
        acknowledged: alerts.filter(a => a.acknowledged).length,
        unacknowledged: alerts.filter(a => !a.acknowledged).length
    };

    const handleAcknowledge = (alertId: string) => {
        setAlerts(prev => prev.map(alert =>
            alert.id === alertId
                ? { ...alert, acknowledged: true, status: 'acknowledged' }
                : alert
        ));
    };

    const handleAssign = (alertId: string) => {
        // In a real app, this would open an assignment dialog
        console.log('Assigning alert:', alertId);
    };

    return (
        <Flex direction="column" gap="size-300">
            {/* Header with Controls */}
            <Flex justifyContent="space-between" alignItems="center">
                <Heading level={1}>Alerts</Heading>
                <Flex gap="size-200" alignItems="center">
                    <SearchField
                        placeholder="Search alerts..."
                        value={searchQuery}
                        onChange={setSearchQuery}
                        width="size-2400"
                    />

                    <Picker
                        label="Severity"
                        selectedKey={severityFilter}
                        onSelectionChange={(key) => setSeverityFilter(key as string)}
                        width="size-1200"
                    >
                        <Item key="all">All Severity</Item>
                        <Item key="high">High</Item>
                        <Item key="medium">Medium</Item>
                        <Item key="low">Low</Item>
                    </Picker>

                    <Picker
                        label="Type"
                        selectedKey={typeFilter}
                        onSelectionChange={(key) => setTypeFilter(key as string)}
                        width="size-1400"
                    >
                        <Item key="all">All Types</Item>
                        <Item key="performance">Performance</Item>
                        <Item key="failure_rate">Failure Rate</Item>
                        <Item key="device">Device</Item>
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

            {/* Alert Statistics */}
            <Grid columns="repeat(6, 1fr)" gap="size-300">
                <View backgroundColor="gray-100" padding="size-200" borderRadius="medium">
                    <Flex direction="column" alignItems="center" gap="size-100">
                        <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{alertStats.total}</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Total Alerts
                        </Text>
                    </Flex>
                </View>

                <View backgroundColor="red-100" padding="size-200" borderRadius="medium">
                    <Flex direction="column" alignItems="center" gap="size-100">
                        <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{alertStats.high}</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            High Severity
                        </Text>
                    </Flex>
                </View>

                <View backgroundColor="orange-100" padding="size-200" borderRadius="medium">
                    <Flex direction="column" alignItems="center" gap="size-100">
                        <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{alertStats.medium}</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Medium Severity
                        </Text>
                    </Flex>
                </View>

                <View backgroundColor="gray-200" padding="size-200" borderRadius="medium">
                    <Flex direction="column" alignItems="center" gap="size-100">
                        <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{alertStats.low}</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Low Severity
                        </Text>
                    </Flex>
                </View>

                <View backgroundColor="green-100" padding="size-200" borderRadius="medium">
                    <Flex direction="column" alignItems="center" gap="size-100">
                        <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{alertStats.acknowledged}</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Acknowledged
                        </Text>
                    </Flex>
                </View>

                <View backgroundColor="blue-100" padding="size-200" borderRadius="medium">
                    <Flex direction="column" alignItems="center" gap="size-100">
                        <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{alertStats.unacknowledged}</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Unacknowledged
                        </Text>
                    </Flex>
                </View>
            </Grid>

            {/* Alert List */}
            <View>
                <Flex justifyContent="space-between" alignItems="center" marginBottom="size-200">
                    <Heading level={3}>Current Alerts</Heading>
                    <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                        {filteredAlerts.length} of {alerts.length} alerts shown
                    </Text>
                </Flex>

                {filteredAlerts.length === 0 ? (
                    <View
                        backgroundColor="green-100"
                        padding="size-400"
                        borderRadius="medium"
                        UNSAFE_style={{ textAlign: 'center' }}
                    >
                        <CheckmarkCircle size="L" UNSAFE_style={{ color: 'var(--spectrum-global-color-green-600)' }} />
                        <Heading level={3} marginTop="size-200">All Clear!</Heading>
                        <Text>No alerts match your current filters.</Text>
                    </View>
                ) : (
                    <View>
                        {filteredAlerts.map((alert) => (
                            <AlertCard
                                key={alert.id}
                                alert={alert}
                                onAcknowledge={handleAcknowledge}
                                onAssign={handleAssign}
                            />
                        ))}
                    </View>
                )}
            </View>

            {/* AI Alert Assistant */}
            <View
                backgroundColor="blue-100"
                borderWidth="thin"
                borderColor="blue-300"
                borderRadius="medium"
                padding="size-300"
            >
                <Heading level={3} marginBottom="size-200">🤖 Adobe AI Alert Assistant</Heading>
                <Flex direction="column" gap="size-150">
                    <Text><strong>💡 Smart Suggestions:</strong></Text>
                    <Text>• Memory alert on Express Editor Core suggests implementing object pooling for canvas operations</Text>
                    <Text>• Template Gallery timeouts indicate network optimization needed - consider CDN improvements</Text>
                    <Text>• Device maintenance alert for Galaxy Tab S9 - scheduled maintenance window recommended</Text>
                    <Text><strong>🔍 Pattern Analysis:</strong> Similar memory spikes detected across Android devices - investigating root cause</Text>
                    <Button variant="primary" marginTop="size-200">
                        <Text>Chat with AI Assistant</Text>
                    </Button>
                </Flex>
            </View>
        </Flex>
    );
}; 