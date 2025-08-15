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
    ProgressBar,
    ProgressCircle,
    Button,
    Dialog,
    DialogTrigger,
    Content,
    Header,
    Divider
} from '@adobe/react-spectrum';
import Clock from '@spectrum-icons/workflow/Clock';
import Play from '@spectrum-icons/workflow/Play';
import Pause from '@spectrum-icons/workflow/Pause';
import Stop from '@spectrum-icons/workflow/Stop';
import Refresh from '@spectrum-icons/workflow/Refresh';
import DataDownload from '@spectrum-icons/workflow/DataDownload';
import Add from '@spectrum-icons/workflow/Add';
import Delete from '@spectrum-icons/workflow/Delete';
import Settings from '@spectrum-icons/workflow/Settings';
import CheckmarkCircle from '@spectrum-icons/workflow/CheckmarkCircle';
import CloseCircle from '@spectrum-icons/workflow/CloseCircle';
import Pending from '@spectrum-icons/workflow/Pending';

import { mockTestQueue, productionTestNames } from '../data/mockData';

const formatTime = (timestamp: number) => {
    const now = Date.now();
    const diff = Math.abs(timestamp - now);
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (timestamp > now) {
        return `in ${hours}h ${minutes}m`;
    } else {
        return `${hours}h ${minutes}m ago`;
    }
};

const formatDuration = (ms: number) => {
    const hours = Math.floor(ms / (1000 * 60 * 60));
    const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
};

interface QueueItemProps {
    queue: any;
    onStart: (queueId: string) => void;
    onPause: (queueId: string) => void;
    onStop: (queueId: string) => void;
    onDelete: (queueId: string) => void;
    onEdit: (queue: any) => void;
}

const QueueItem: React.FC<QueueItemProps> = ({
    queue,
    onStart,
    onPause,
    onStop,
    onDelete,
    onEdit
}) => {
    const getStatusColor = () => {
        switch (queue.status) {
            case 'running': return 'positive';
            case 'pending': return 'info';
            case 'completed': return 'neutral';
            case 'failed': return 'negative';
            default: return 'neutral';
        }
    };

    const getStatusIcon = () => {
        switch (queue.status) {
            case 'running': return <ProgressCircle size="S" isIndeterminate />;
            case 'pending': return <Pending size="S" />;
            case 'completed': return <CheckmarkCircle size="S" />;
            case 'failed': return <CloseCircle size="S" />;
            default: return <Clock size="S" />;
        }
    };

    const getPriorityColor = () => {
        switch (queue.priority) {
            case 'high': return 'negative';
            case 'medium': return 'notice';
            case 'low': return 'info';
            default: return 'neutral';
        }
    };

    const progress = queue.totalTests > 0 ?
        ((queue.completedTests / queue.totalTests) * 100) : 0;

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
                {/* Queue Header */}
                <Flex justifyContent="space-between" alignItems="flex-start">
                    <Flex direction="column" gap="size-100" flex="1">
                        <Flex alignItems="center" gap="size-150">
                            <StatusLight variant={getStatusColor()}>
                                {getStatusIcon()}
                                {queue.status}
                            </StatusLight>
                            <Badge variant={getPriorityColor() as any}>
                                {queue.priority} priority
                            </Badge>
                            <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                                {formatTime(queue.scheduledTime)}
                            </Text>
                        </Flex>

                        <Heading level={4} UNSAFE_style={{ margin: 0 }}>
                            {queue.queueName}
                        </Heading>

                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Created by: {queue.createdBy}
                        </Text>
                    </Flex>

                    <ButtonGroup>
                        {queue.status === 'pending' && (
                            <ActionButton size="S" onPress={() => onStart(queue.id)}>
                                <Play />
                                <Text>Start</Text>
                            </ActionButton>
                        )}
                        {queue.status === 'running' && (
                            <>
                                <ActionButton size="S" onPress={() => onPause(queue.id)}>
                                    <Pause />
                                    <Text>Pause</Text>
                                </ActionButton>
                                <ActionButton size="S" onPress={() => onStop(queue.id)}>
                                    <Stop />
                                    <Text>Stop</Text>
                                </ActionButton>
                            </>
                        )}
                        <ActionButton size="S" onPress={() => onEdit(queue)}>
                            <Settings />
                            <Text>Edit</Text>
                        </ActionButton>
                        <ActionButton size="S" variant="negative" onPress={() => onDelete(queue.id)}>
                            <Delete />
                            <Text>Delete</Text>
                        </ActionButton>
                    </ButtonGroup>
                </Flex>

                {/* Progress */}
                <View>
                    <Flex justifyContent="space-between" alignItems="center" marginBottom="size-100">
                        <Text UNSAFE_style={{ fontSize: '12px', fontWeight: 500 }}>
                            Progress: {queue.completedTests}/{queue.totalTests} tests
                        </Text>
                        <Text UNSAFE_style={{ fontSize: '12px' }}>
                            {progress.toFixed(1)}%
                        </Text>
                    </Flex>
                    <ProgressBar
                        value={queue.completedTests}
                        maxValue={queue.totalTests}
                        variant={queue.failedTests > 0 ? "negative" : "positive"}
                    />
                </View>

                {/* Current Test */}
                {queue.currentTest && (
                    <View backgroundColor="blue-100" padding="size-150" borderRadius="medium">
                        <Text UNSAFE_style={{ fontSize: '12px', fontWeight: 500 }}>
                            Currently running: {queue.currentTest}
                        </Text>
                        <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Suite: {queue.currentSuite}
                        </Text>
                    </View>
                )}

                {/* Test Statistics */}
                <Grid columns="repeat(4, 1fr)" gap="size-150">
                    <Flex direction="column" alignItems="center">
                        <Text UNSAFE_style={{ fontSize: '16px', fontWeight: 600 }}>
                            {queue.totalTests}
                        </Text>
                        <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Total
                        </Text>
                    </Flex>
                    <Flex direction="column" alignItems="center">
                        <Text UNSAFE_style={{ fontSize: '16px', fontWeight: 600, color: 'var(--spectrum-global-color-green-600)' }}>
                            {queue.completedTests}
                        </Text>
                        <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Completed
                        </Text>
                    </Flex>
                    <Flex direction="column" alignItems="center">
                        <Text UNSAFE_style={{ fontSize: '16px', fontWeight: 600, color: 'var(--spectrum-global-color-red-600)' }}>
                            {queue.failedTests}
                        </Text>
                        <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Failed
                        </Text>
                    </Flex>
                    <Flex direction="column" alignItems="center">
                        <Text UNSAFE_style={{ fontSize: '16px', fontWeight: 600, color: 'var(--spectrum-global-color-blue-600)' }}>
                            {queue.remainingTests}
                        </Text>
                        <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Remaining
                        </Text>
                    </Flex>
                </Grid>

                {/* Devices and Tags */}
                <Flex direction="column" gap="size-100">
                    <Flex alignItems="center" gap="size-100" wrap>
                        <Text UNSAFE_style={{ fontSize: '12px', fontWeight: 500 }}>Devices:</Text>
                        {queue.assignedDevices.map((device: string, index: number) => (
                            <Badge key={index} variant="info">{device}</Badge>
                        ))}
                    </Flex>

                    {queue.tags && queue.tags.length > 0 && (
                        <Flex alignItems="center" gap="size-100" wrap>
                            <Text UNSAFE_style={{ fontSize: '12px', fontWeight: 500 }}>Tags:</Text>
                            {queue.tags.map((tag: string, index: number) => (
                                <Badge key={index} variant="neutral">{tag}</Badge>
                            ))}
                        </Flex>
                    )}
                </Flex>

                {/* Estimated Duration */}
                <Flex justifyContent="space-between" alignItems="center">
                    <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                        Estimated duration: {formatDuration(queue.estimatedDuration)}
                    </Text>
                    <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                        Scheduled: {formatTime(queue.scheduledTime)}
                    </Text>
                </Flex>
            </Flex>
        </View>
    );
};

export const TestQueue: React.FC = () => {
    const [statusFilter, setStatusFilter] = useState('all');
    const [priorityFilter, setPriorityFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [queues, setQueues] = useState(mockTestQueue);
    const [showCreateDialog, setShowCreateDialog] = useState(false);

    const filteredQueues = queues.filter(queue => {
        const matchesStatus = statusFilter === 'all' || queue.status === statusFilter;
        const matchesPriority = priorityFilter === 'all' || queue.priority === priorityFilter;
        const matchesSearch = searchQuery === '' ||
            queue.queueName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            queue.createdBy.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesStatus && matchesPriority && matchesSearch;
    });

    const queueStats = {
        total: queues.length,
        running: queues.filter(q => q.status === 'running').length,
        pending: queues.filter(q => q.status === 'pending').length,
        completed: queues.filter(q => q.status === 'completed').length,
        failed: queues.filter(q => q.status === 'failed').length,
        totalTests: queues.reduce((sum, q) => sum + q.totalTests, 0),
        completedTests: queues.reduce((sum, q) => sum + q.completedTests, 0)
    };

    const handleStart = (queueId: string) => {
        setQueues(prev => prev.map(q =>
            q.id === queueId ? { ...q, status: 'running' } : q
        ));
    };

    const handlePause = (queueId: string) => {
        setQueues(prev => prev.map(q =>
            q.id === queueId ? { ...q, status: 'paused' } : q
        ));
    };

    const handleStop = (queueId: string) => {
        setQueues(prev => prev.map(q =>
            q.id === queueId ? { ...q, status: 'stopped' } : q
        ));
    };

    const handleDelete = (queueId: string) => {
        setQueues(prev => prev.filter(q => q.id !== queueId));
    };

    const handleEdit = (queue: any) => {
        console.log('Editing queue:', queue.queueName);
        // In a real app, this would open an edit dialog
    };

    return (
        <Flex direction="column" gap="size-300">
            {/* Header with Controls */}
            <Flex justifyContent="space-between" alignItems="center">
                <Heading level={1}>Test Queue</Heading>
                <Flex gap="size-200" alignItems="center">
                    <SearchField
                        placeholder="Search queues..."
                        value={searchQuery}
                        onChange={setSearchQuery}
                        width="size-2400"
                    />

                    <Picker
                        label="Status"
                        selectedKey={statusFilter}
                        onSelectionChange={(key) => setStatusFilter(key as string)}
                        width="size-1200"
                    >
                        <Item key="all">All Status</Item>
                        <Item key="running">Running</Item>
                        <Item key="pending">Pending</Item>
                        <Item key="completed">Completed</Item>
                        <Item key="failed">Failed</Item>
                    </Picker>

                    <Picker
                        label="Priority"
                        selectedKey={priorityFilter}
                        onSelectionChange={(key) => setPriorityFilter(key as string)}
                        width="size-1200"
                    >
                        <Item key="all">All Priority</Item>
                        <Item key="high">High</Item>
                        <Item key="medium">Medium</Item>
                        <Item key="low">Low</Item>
                    </Picker>

                    <ButtonGroup>
                        <ActionButton onPress={() => setShowCreateDialog(true)}>
                            <Add />
                            <Text>New Queue</Text>
                        </ActionButton>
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

            {/* Queue Statistics */}
            <Grid columns="repeat(7, 1fr)" gap="size-300">
                <View backgroundColor="gray-100" padding="size-200" borderRadius="medium">
                    <Flex direction="column" alignItems="center" gap="size-100">
                        <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{queueStats.total}</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Total Queues
                        </Text>
                    </Flex>
                </View>

                <View backgroundColor="green-100" padding="size-200" borderRadius="medium">
                    <Flex direction="column" alignItems="center" gap="size-100">
                        <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{queueStats.running}</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Running
                        </Text>
                    </Flex>
                </View>

                <View backgroundColor="blue-100" padding="size-200" borderRadius="medium">
                    <Flex direction="column" alignItems="center" gap="size-100">
                        <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{queueStats.pending}</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Pending
                        </Text>
                    </Flex>
                </View>

                <View backgroundColor="gray-200" padding="size-200" borderRadius="medium">
                    <Flex direction="column" alignItems="center" gap="size-100">
                        <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{queueStats.completed}</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Completed
                        </Text>
                    </Flex>
                </View>

                <View backgroundColor="red-100" padding="size-200" borderRadius="medium">
                    <Flex direction="column" alignItems="center" gap="size-100">
                        <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{queueStats.failed}</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Failed
                        </Text>
                    </Flex>
                </View>

                <View backgroundColor="purple-100" padding="size-200" borderRadius="medium">
                    <Flex direction="column" alignItems="center" gap="size-100">
                        <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{queueStats.totalTests}</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Total Tests
                        </Text>
                    </Flex>
                </View>

                <View backgroundColor="orange-100" padding="size-200" borderRadius="medium">
                    <Flex direction="column" alignItems="center" gap="size-100">
                        <Text UNSAFE_style={{ fontSize: '24px', fontWeight: 600 }}>{queueStats.completedTests}</Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            Completed Tests
                        </Text>
                    </Flex>
                </View>
            </Grid>

            {/* Queue List */}
            <View>
                <Flex justifyContent="space-between" alignItems="center" marginBottom="size-200">
                    <Heading level={3}>Active Queues</Heading>
                    <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                        {filteredQueues.length} of {queues.length} queues shown
                    </Text>
                </Flex>

                {filteredQueues.length === 0 ? (
                    <View
                        backgroundColor="gray-100"
                        padding="size-400"
                        borderRadius="medium"
                        UNSAFE_style={{ textAlign: 'center' }}
                    >
                        <Clock size="L" />
                        <Heading level={3} marginTop="size-200">No Queues Found</Heading>
                        <Text>No test queues match your current filters.</Text>
                        <Button variant="primary" marginTop="size-200" onPress={() => setShowCreateDialog(true)}>
                            <Add />
                            <Text>Create New Queue</Text>
                        </Button>
                    </View>
                ) : (
                    <View>
                        {filteredQueues.map((queue) => (
                            <QueueItem
                                key={queue.id}
                                queue={queue}
                                onStart={handleStart}
                                onPause={handlePause}
                                onStop={handleStop}
                                onDelete={handleDelete}
                                onEdit={handleEdit}
                            />
                        ))}
                    </View>
                )}
            </View>

            {/* AI Queue Optimization */}
            <View
                backgroundColor="blue-100"
                borderWidth="thin"
                borderColor="blue-300"
                borderRadius="medium"
                padding="size-300"
            >
                <Heading level={3} marginBottom="size-200">🤖 Adobe AI Queue Optimizer</Heading>
                <Grid columns="repeat(2, 1fr)" gap="size-300">
                    <Flex direction="column" gap="size-150">
                        <Text><strong>• Queue Efficiency:</strong> Current queues utilizing 78% of available device capacity</Text>
                        <Text><strong>• Scheduling Optimization:</strong> Running iOS tests at 2 AM reduces execution time by 23%</Text>
                        <Text><strong>• Resource Allocation:</strong> Memory-intensive tests should run on iPad Pro and Galaxy Tab S9</Text>
                    </Flex>
                    <Flex direction="column" gap="size-150">
                        <Text><strong>• Failure Prediction:</strong> 92% chance of success for current nightly regression queue</Text>
                        <Text><strong>• Load Balancing:</strong> Distribute Android tests across Galaxy S24 and Pixel 8 for optimal performance</Text>
                        <Text><strong>• Smart Scheduling:</strong> AI suggests running memory audits during off-peak hours for better stability</Text>
                    </Flex>
                </Grid>
            </View>

            {/* Create Queue Dialog */}
            {showCreateDialog && (
                <Dialog isOpen={showCreateDialog} onDismiss={() => setShowCreateDialog(false)} size="L">
                    <Header>
                        <Heading level={2}>Create New Test Queue</Heading>
                    </Header>
                    <Divider />
                    <Content>
                        <Flex direction="column" gap="size-300">
                            <Text>Queue creation form would go here with options for:</Text>
                            <Text>• Queue name and description</Text>
                            <Text>• Test suite selection</Text>
                            <Text>• Device assignment</Text>
                            <Text>• Scheduling options</Text>
                            <Text>• Priority and tags</Text>
                        </Flex>
                    </Content>
                    <ButtonGroup>
                        <Button variant="secondary" onPress={() => setShowCreateDialog(false)}>
                            Cancel
                        </Button>
                        <Button variant="primary" onPress={() => setShowCreateDialog(false)}>
                            Create Queue
                        </Button>
                    </ButtonGroup>
                </Dialog>
            )}
        </Flex>
    );
}; 