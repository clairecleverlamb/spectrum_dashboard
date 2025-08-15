import React, { useState } from 'react';
import {
    Grid,
    View,
    Flex,
    Heading,
    Text,
    Switch,
    TextField,
    NumberField,
    Picker,
    Item,
    Button,
    ButtonGroup,
    ActionButton,
    TextArea,
    Slider,
    CheckboxGroup,
    Checkbox,
    RadioGroup,
    Radio,
    Divider,
    Badge,
    StatusLight,
    Well,
    AlertDialog,
    DialogTrigger,
    Content,
    Header
} from '@adobe/react-spectrum';
import SettingsIcon from '@spectrum-icons/workflow/Settings';
import SaveFloppy from '@spectrum-icons/workflow/SaveFloppy';
import Refresh from '@spectrum-icons/workflow/Refresh';
import DataDownload from '@spectrum-icons/workflow/DataDownload';
import DataUpload from '@spectrum-icons/workflow/DataUpload';
import CloudOutline from '@spectrum-icons/workflow/CloudOutline';
import DeviceDesktop from '@spectrum-icons/workflow/DeviceDesktop';
import Bell from '@spectrum-icons/workflow/Bell';
import LockClosed from '@spectrum-icons/workflow/LockClosed';
import UserActivity from '@spectrum-icons/workflow/UserActivity';
import GraphBarVertical from '@spectrum-icons/workflow/GraphBarVertical';
import Clock from '@spectrum-icons/workflow/Clock';
import Email from '@spectrum-icons/workflow/Email';
import Comment from '@spectrum-icons/workflow/Comment';
import Key from '@spectrum-icons/workflow/Key';
import CheckmarkCircle from '@spectrum-icons/workflow/CheckmarkCircle';
import CloseCircle from '@spectrum-icons/workflow/CloseCircle';

interface SettingsState {
    // Test Execution Settings
    defaultTimeout: number;
    retryAttempts: number;
    parallelExecution: boolean;
    maxConcurrentTests: number;
    screenshotOnFailure: boolean;
    videoRecording: boolean;
    memoryProfiling: boolean;

    // Device Management
    deviceHealthCheck: boolean;
    deviceRotation: boolean;
    autoCleanup: boolean;
    batteryThreshold: number;

    // Notification Settings
    emailNotifications: boolean;
    slackNotifications: boolean;
    alertOnFailure: boolean;
    alertOnSuccess: boolean;
    notificationThreshold: number;

    // Data Retention
    retentionDays: number;
    archiveResults: boolean;
    exportFormat: string;

    // Performance Monitoring
    memoryThreshold: number;
    cpuThreshold: number;
    networkTimeout: number;

    // Environment Configuration
    defaultEnvironment: string;
    environments: string[];

    // Security Settings
    ssoEnabled: boolean;
    apiKeyRotation: boolean;
    encryptResults: boolean;

    // Integration Settings
    browserStackIntegration: boolean;
    awsIntegration: boolean;
    jiraIntegration: boolean;

    // UI Settings
    theme: string;
    autoRefresh: boolean;
    refreshInterval: number;

    // Advanced Settings
    debugMode: boolean;
    verboseLogging: boolean;
    metricsCollection: boolean;
}

export const Settings: React.FC = () => {
    const [settings, setSettings] = useState<SettingsState>({
        // Test Execution Settings
        defaultTimeout: 300,
        retryAttempts: 3,
        parallelExecution: true,
        maxConcurrentTests: 5,
        screenshotOnFailure: true,
        videoRecording: false,
        memoryProfiling: true,

        // Device Management
        deviceHealthCheck: true,
        deviceRotation: true,
        autoCleanup: true,
        batteryThreshold: 20,

        // Notification Settings
        emailNotifications: true,
        slackNotifications: true,
        alertOnFailure: true,
        alertOnSuccess: false,
        notificationThreshold: 5,

        // Data Retention
        retentionDays: 30,
        archiveResults: true,
        exportFormat: 'json',

        // Performance Monitoring
        memoryThreshold: 80,
        cpuThreshold: 85,
        networkTimeout: 30,

        // Environment Configuration
        defaultEnvironment: 'stage',
        environments: ['production', 'stage', 'development'],

        // Security Settings
        ssoEnabled: true,
        apiKeyRotation: true,
        encryptResults: true,

        // Integration Settings
        browserStackIntegration: true,
        awsIntegration: true,
        jiraIntegration: false,

        // UI Settings
        theme: 'light',
        autoRefresh: true,
        refreshInterval: 30,

        // Advanced Settings
        debugMode: false,
        verboseLogging: false,
        metricsCollection: true
    });

    const [hasChanges, setHasChanges] = useState(false);
    const [selectedSection, setSelectedSection] = useState('execution');
    const [showResetDialog, setShowResetDialog] = useState(false);

    const updateSetting = (key: keyof SettingsState, value: any) => {
        setSettings(prev => ({
            ...prev,
            [key]: value
        }));
        setHasChanges(true);
    };

    const handleSaveSettings = () => {
        // In a real app, this would save to the backend
        console.log('Saving settings:', settings);
        setHasChanges(false);
    };

    const handleResetSettings = () => {
        // Reset to defaults
        setSettings({
            defaultTimeout: 300,
            retryAttempts: 3,
            parallelExecution: true,
            maxConcurrentTests: 5,
            screenshotOnFailure: true,
            videoRecording: false,
            memoryProfiling: true,
            deviceHealthCheck: true,
            deviceRotation: true,
            autoCleanup: true,
            batteryThreshold: 20,
            emailNotifications: true,
            slackNotifications: true,
            alertOnFailure: true,
            alertOnSuccess: false,
            notificationThreshold: 5,
            retentionDays: 30,
            archiveResults: true,
            exportFormat: 'json',
            memoryThreshold: 80,
            cpuThreshold: 85,
            networkTimeout: 30,
            defaultEnvironment: 'stage',
            environments: ['production', 'stage', 'development'],
            ssoEnabled: true,
            apiKeyRotation: true,
            encryptResults: true,
            browserStackIntegration: true,
            awsIntegration: true,
            jiraIntegration: false,
            theme: 'light',
            autoRefresh: true,
            refreshInterval: 30,
            debugMode: false,
            verboseLogging: false,
            metricsCollection: true
        });
        setHasChanges(false);
        setShowResetDialog(false);
    };

    const settingsSections = [
        { id: 'execution', label: 'Test Execution', icon: <SettingsIcon size="S" /> },
        { id: 'devices', label: 'Device Management', icon: <DeviceDesktop size="S" /> },
        { id: 'notifications', label: 'Notifications', icon: <Bell size="S" /> },
        { id: 'data', label: 'Data & Storage', icon: <DataDownload size="S" /> },
        { id: 'performance', label: 'Performance', icon: <GraphBarVertical size="S" /> },
        { id: 'environment', label: 'Environment', icon: <CloudOutline size="S" /> },
        { id: 'security', label: 'Security', icon: <LockClosed size="S" /> },
        { id: 'integrations', label: 'Integrations', icon: <CloudOutline size="S" /> },
        { id: 'ui', label: 'User Interface', icon: <UserActivity size="S" /> },
        { id: 'advanced', label: 'Advanced', icon: <SettingsIcon size="S" /> }
    ];

    const renderExecutionSettings = () => (
        <Flex direction="column" gap="size-300">
            <Heading level={3}>Test Execution Configuration</Heading>

            <Grid columns="repeat(2, 1fr)" gap="size-300">
                <NumberField
                    label="Default Timeout (seconds)"
                    value={settings.defaultTimeout}
                    onChange={(value) => updateSetting('defaultTimeout', value)}
                    minValue={30}
                    maxValue={3600}
                    formatOptions={{ style: 'unit', unit: 'second' }}
                />

                <NumberField
                    label="Retry Attempts"
                    value={settings.retryAttempts}
                    onChange={(value) => updateSetting('retryAttempts', value)}
                    minValue={0}
                    maxValue={10}
                />

                <NumberField
                    label="Max Concurrent Tests"
                    value={settings.maxConcurrentTests}
                    onChange={(value) => updateSetting('maxConcurrentTests', value)}
                    minValue={1}
                    maxValue={20}
                />

                <View>
                    <Switch
                        isSelected={settings.parallelExecution}
                        onChange={(value) => updateSetting('parallelExecution', value)}
                    >
                        Parallel Execution
                    </Switch>
                </View>
            </Grid>

            <Divider />

            <Heading level={4}>Test Artifacts</Heading>
            <Grid columns="repeat(3, 1fr)" gap="size-300">
                <Switch
                    isSelected={settings.screenshotOnFailure}
                    onChange={(value) => updateSetting('screenshotOnFailure', value)}
                >
                    Screenshot on Failure
                </Switch>

                <Switch
                    isSelected={settings.videoRecording}
                    onChange={(value) => updateSetting('videoRecording', value)}
                >
                    Video Recording
                </Switch>

                <Switch
                    isSelected={settings.memoryProfiling}
                    onChange={(value) => updateSetting('memoryProfiling', value)}
                >
                    Memory Profiling
                </Switch>
            </Grid>
        </Flex>
    );

    const renderDeviceSettings = () => (
        <Flex direction="column" gap="size-300">
            <Heading level={3}>Device Management</Heading>

            <Grid columns="repeat(2, 1fr)" gap="size-300">
                <Switch
                    isSelected={settings.deviceHealthCheck}
                    onChange={(value) => updateSetting('deviceHealthCheck', value)}
                >
                    Automatic Health Checks
                </Switch>

                <Switch
                    isSelected={settings.deviceRotation}
                    onChange={(value) => updateSetting('deviceRotation', value)}
                >
                    Device Rotation
                </Switch>

                <Switch
                    isSelected={settings.autoCleanup}
                    onChange={(value) => updateSetting('autoCleanup', value)}
                >
                    Auto Cleanup
                </Switch>

                <View>
                    <Slider
                        label="Battery Threshold (%)"
                        value={settings.batteryThreshold}
                        onChange={(value) => updateSetting('batteryThreshold', value)}
                        minValue={10}
                        maxValue={90}
                        formatOptions={{ style: 'percent', maximumFractionDigits: 0 }}
                    />
                </View>
            </Grid>

            <Well>
                <Heading level={4}>Device Status</Heading>
                <Grid columns="repeat(3, 1fr)" gap="size-200">
                    <View>
                        <StatusLight variant="positive">
                            <CheckmarkCircle size="S" />
                            iPhone 15 Pro
                        </StatusLight>
                        <Text UNSAFE_style={{ fontSize: '12px' }}>Online • 87% battery</Text>
                    </View>
                    <View>
                        <StatusLight variant="positive">
                            <CheckmarkCircle size="S" />
                            Samsung Galaxy S24
                        </StatusLight>
                        <Text UNSAFE_style={{ fontSize: '12px' }}>Online • 92% battery</Text>
                    </View>
                    <View>
                        <StatusLight variant="negative">
                            <CloseCircle size="S" />
                            iPad Pro
                        </StatusLight>
                        <Text UNSAFE_style={{ fontSize: '12px' }}>Offline • Last seen 2h ago</Text>
                    </View>
                </Grid>
            </Well>
        </Flex>
    );

    const renderNotificationSettings = () => (
        <Flex direction="column" gap="size-300">
            <Heading level={3}>Notification Settings</Heading>

            <Grid columns="repeat(2, 1fr)" gap="size-300">
                <Switch
                    isSelected={settings.emailNotifications}
                    onChange={(value) => updateSetting('emailNotifications', value)}
                >
                    <Email size="S" />
                    Email Notifications
                </Switch>

                <Switch
                    isSelected={settings.slackNotifications}
                    onChange={(value) => updateSetting('slackNotifications', value)}
                >
                    <Comment size="S" />
                    Slack Notifications
                </Switch>

                <Switch
                    isSelected={settings.alertOnFailure}
                    onChange={(value) => updateSetting('alertOnFailure', value)}
                >
                    Alert on Test Failure
                </Switch>

                <Switch
                    isSelected={settings.alertOnSuccess}
                    onChange={(value) => updateSetting('alertOnSuccess', value)}
                >
                    Alert on Success
                </Switch>
            </Grid>

            <NumberField
                label="Failure Threshold (before alert)"
                value={settings.notificationThreshold}
                onChange={(value) => updateSetting('notificationThreshold', value)}
                minValue={1}
                maxValue={20}
            />

            <Well>
                <Heading level={4}>Notification Channels</Heading>
                <Flex direction="column" gap="size-150">
                    <Text>📧 Email: express-mobile-team@adobe.com</Text>
                    <Text>💬 Slack: #express-mobile-appcenter-support</Text>
                    <Text>🔔 Push: Adobe Teams Mobile App</Text>
                </Flex>
            </Well>
        </Flex>
    );

    const renderDataSettings = () => (
        <Flex direction="column" gap="size-300">
            <Heading level={3}>Data & Storage Configuration</Heading>

            <Grid columns="repeat(2, 1fr)" gap="size-300">
                <NumberField
                    label="Data Retention (days)"
                    value={settings.retentionDays}
                    onChange={(value) => updateSetting('retentionDays', value)}
                    minValue={7}
                    maxValue={365}
                />

                <Picker
                    label="Export Format"
                    selectedKey={settings.exportFormat}
                    onSelectionChange={(key) => updateSetting('exportFormat', key)}
                >
                    <Item key="json">JSON</Item>
                    <Item key="csv">CSV</Item>
                    <Item key="xml">XML</Item>
                    <Item key="excel">Excel</Item>
                </Picker>
            </Grid>

            <Switch
                isSelected={settings.archiveResults}
                onChange={(value) => updateSetting('archiveResults', value)}
            >
                Archive Old Results
            </Switch>

            <Well>
                <Heading level={4}>Storage Usage</Heading>
                <Grid columns="repeat(3, 1fr)" gap="size-200">
                    <View>
                        <Text UNSAFE_style={{ fontSize: '16px', fontWeight: 600 }}>2.4 GB</Text>
                        <Text UNSAFE_style={{ fontSize: '12px' }}>Test Results</Text>
                    </View>
                    <View>
                        <Text UNSAFE_style={{ fontSize: '16px', fontWeight: 600 }}>847 MB</Text>
                        <Text UNSAFE_style={{ fontSize: '12px' }}>Screenshots</Text>
                    </View>
                    <View>
                        <Text UNSAFE_style={{ fontSize: '16px', fontWeight: 600 }}>1.2 GB</Text>
                        <Text UNSAFE_style={{ fontSize: '12px' }}>Video Recordings</Text>
                    </View>
                </Grid>
            </Well>
        </Flex>
    );

    const renderPerformanceSettings = () => (
        <Flex direction="column" gap="size-300">
            <Heading level={3}>Performance Monitoring</Heading>

            <Grid columns="repeat(2, 1fr)" gap="size-300">
                <View>
                    <Slider
                        label="Memory Threshold (%)"
                        value={settings.memoryThreshold}
                        onChange={(value) => updateSetting('memoryThreshold', value)}
                        minValue={50}
                        maxValue={95}
                        formatOptions={{ style: 'percent', maximumFractionDigits: 0 }}
                    />
                </View>

                <View>
                    <Slider
                        label="CPU Threshold (%)"
                        value={settings.cpuThreshold}
                        onChange={(value) => updateSetting('cpuThreshold', value)}
                        minValue={50}
                        maxValue={95}
                        formatOptions={{ style: 'percent', maximumFractionDigits: 0 }}
                    />
                </View>

                <NumberField
                    label="Network Timeout (seconds)"
                    value={settings.networkTimeout}
                    onChange={(value) => updateSetting('networkTimeout', value)}
                    minValue={10}
                    maxValue={300}
                />
            </Grid>

            <Well>
                <Heading level={4}>Current Performance</Heading>
                <Grid columns="repeat(3, 1fr)" gap="size-200">
                    <View>
                        <Text UNSAFE_style={{ fontSize: '16px', fontWeight: 600, color: 'var(--spectrum-global-color-green-600)' }}>
                            67%
                        </Text>
                        <Text UNSAFE_style={{ fontSize: '12px' }}>Memory Usage</Text>
                    </View>
                    <View>
                        <Text UNSAFE_style={{ fontSize: '16px', fontWeight: 600, color: 'var(--spectrum-global-color-blue-600)' }}>
                            42%
                        </Text>
                        <Text UNSAFE_style={{ fontSize: '12px' }}>CPU Usage</Text>
                    </View>
                    <View>
                        <Text UNSAFE_style={{ fontSize: '16px', fontWeight: 600, color: 'var(--spectrum-global-color-green-600)' }}>
                            145ms
                        </Text>
                        <Text UNSAFE_style={{ fontSize: '12px' }}>Avg Response Time</Text>
                    </View>
                </Grid>
            </Well>
        </Flex>
    );

    const renderEnvironmentSettings = () => (
        <Flex direction="column" gap="size-300">
            <Heading level={3}>Environment Configuration</Heading>

            <Picker
                label="Default Environment"
                selectedKey={settings.defaultEnvironment}
                onSelectionChange={(key) => updateSetting('defaultEnvironment', key)}
            >
                <Item key="production">Production</Item>
                <Item key="stage">Stage</Item>
                <Item key="development">Development</Item>
            </Picker>

            <Well>
                <Heading level={4}>Environment Status</Heading>
                <Grid columns="repeat(3, 1fr)" gap="size-200">
                    <View>
                        <StatusLight variant="positive">
                            <CheckmarkCircle size="S" />
                            Production
                        </StatusLight>
                        <Text UNSAFE_style={{ fontSize: '12px' }}>Healthy • Last check: 2m ago</Text>
                    </View>
                    <View>
                        <StatusLight variant="positive">
                            <CheckmarkCircle size="S" />
                            Stage
                        </StatusLight>
                        <Text UNSAFE_style={{ fontSize: '12px' }}>Healthy • Last check: 1m ago</Text>
                    </View>
                    <View>
                        <StatusLight variant="info">
                            <Clock size="S" />
                            Development
                        </StatusLight>
                        <Text UNSAFE_style={{ fontSize: '12px' }}>Updating • ETA: 5m</Text>
                    </View>
                </Grid>
            </Well>
        </Flex>
    );

    const renderSecuritySettings = () => (
        <Flex direction="column" gap="size-300">
            <Heading level={3}>Security Settings</Heading>

            <Grid columns="repeat(2, 1fr)" gap="size-300">
                <Switch
                    isSelected={settings.ssoEnabled}
                    onChange={(value) => updateSetting('ssoEnabled', value)}
                >
                    <Key size="S" />
                    SSO Authentication
                </Switch>

                <Switch
                    isSelected={settings.apiKeyRotation}
                    onChange={(value) => updateSetting('apiKeyRotation', value)}
                >
                    Automatic API Key Rotation
                </Switch>

                <Switch
                    isSelected={settings.encryptResults}
                    onChange={(value) => updateSetting('encryptResults', value)}
                >
                    Encrypt Test Results
                </Switch>
            </Grid>

            <Well>
                <Heading level={4}>Security Status</Heading>
                <Flex direction="column" gap="size-150">
                    <Text>🔒 SSL Certificate: Valid until Dec 2024</Text>
                    <Text>🔑 API Keys: Last rotated 15 days ago</Text>
                    <Text>👤 SSO: Active with Adobe Identity</Text>
                    <Text>🛡️ Encryption: AES-256 enabled</Text>
                </Flex>
            </Well>
        </Flex>
    );

    const renderIntegrationSettings = () => (
        <Flex direction="column" gap="size-300">
            <Heading level={3}>Integration Settings</Heading>

            <Grid columns="repeat(2, 1fr)" gap="size-300">
                <Switch
                    isSelected={settings.browserStackIntegration}
                    onChange={(value) => updateSetting('browserStackIntegration', value)}
                >
                    BrowserStack Integration
                </Switch>

                <Switch
                    isSelected={settings.awsIntegration}
                    onChange={(value) => updateSetting('awsIntegration', value)}
                >
                    AWS Device Farm
                </Switch>

                <Switch
                    isSelected={settings.jiraIntegration}
                    onChange={(value) => updateSetting('jiraIntegration', value)}
                >
                    JIRA Integration
                </Switch>
            </Grid>

            <Well>
                <Heading level={4}>Integration Status</Heading>
                <Flex direction="column" gap="size-150">
                    <StatusLight variant="positive">
                        <CheckmarkCircle size="S" />
                        BrowserStack: Connected (47 devices available)
                    </StatusLight>
                    <StatusLight variant="positive">
                        <CheckmarkCircle size="S" />
                        AWS Device Farm: Connected (23 devices available)
                    </StatusLight>
                    <StatusLight variant="neutral">
                        <Clock size="S" />
                        JIRA: Not configured
                    </StatusLight>
                </Flex>
            </Well>
        </Flex>
    );

    const renderUISettings = () => (
        <Flex direction="column" gap="size-300">
            <Heading level={3}>User Interface Settings</Heading>

            <Grid columns="repeat(2, 1fr)" gap="size-300">
                <RadioGroup
                    label="Theme"
                    value={settings.theme}
                    onChange={(value) => updateSetting('theme', value)}
                >
                    <Radio value="light">Light</Radio>
                    <Radio value="dark">Dark</Radio>
                    <Radio value="auto">Auto</Radio>
                </RadioGroup>

                <View>
                    <Switch
                        isSelected={settings.autoRefresh}
                        onChange={(value) => updateSetting('autoRefresh', value)}
                    >
                        Auto Refresh
                    </Switch>

                    {settings.autoRefresh && (
                        <NumberField
                            label="Refresh Interval (seconds)"
                            value={settings.refreshInterval}
                            onChange={(value) => updateSetting('refreshInterval', value)}
                            minValue={10}
                            maxValue={300}
                        />
                    )}
                </View>
            </Grid>
        </Flex>
    );

    const renderAdvancedSettings = () => (
        <Flex direction="column" gap="size-300">
            <Heading level={3}>Advanced Settings</Heading>

            <Grid columns="repeat(2, 1fr)" gap="size-300">
                <Switch
                    isSelected={settings.debugMode}
                    onChange={(value) => updateSetting('debugMode', value)}
                >
                    Debug Mode
                </Switch>

                <Switch
                    isSelected={settings.verboseLogging}
                    onChange={(value) => updateSetting('verboseLogging', value)}
                >
                    Verbose Logging
                </Switch>

                <Switch
                    isSelected={settings.metricsCollection}
                    onChange={(value) => updateSetting('metricsCollection', value)}
                >
                    Metrics Collection
                </Switch>
            </Grid>

            <Well>
                <Heading level={4}>Debug Mode</Heading>
                <Text>
                    <strong>Debug Mode:</strong> Enables detailed logging and increases test execution time.
                    Only enable when troubleshooting issues.
                </Text>
            </Well>
        </Flex>
    );

    const renderSettingsContent = () => {
        switch (selectedSection) {
            case 'execution': return renderExecutionSettings();
            case 'devices': return renderDeviceSettings();
            case 'notifications': return renderNotificationSettings();
            case 'data': return renderDataSettings();
            case 'performance': return renderPerformanceSettings();
            case 'environment': return renderEnvironmentSettings();
            case 'security': return renderSecuritySettings();
            case 'integrations': return renderIntegrationSettings();
            case 'ui': return renderUISettings();
            case 'advanced': return renderAdvancedSettings();
            default: return renderExecutionSettings();
        }
    };

    return (
        <Flex direction="column" gap="size-300">
            {/* Header */}
            <Flex justifyContent="space-between" alignItems="center">
                <Heading level={1}>Settings</Heading>
                <ButtonGroup>
                    <ActionButton isDisabled={!hasChanges} onPress={handleSaveSettings}>
                        <SaveFloppy />
                        <Text>Save Changes</Text>
                    </ActionButton>
                    <ActionButton onPress={() => setHasChanges(false)}>
                        <Refresh />
                        <Text>Refresh</Text>
                    </ActionButton>
                    <ActionButton>
                        <DataDownload />
                        <Text>Export Config</Text>
                    </ActionButton>
                    <ActionButton>
                        <DataUpload />
                        <Text>Import Config</Text>
                    </ActionButton>
                    <DialogTrigger>
                        <ActionButton variant="secondary">
                            <Text>Reset to Defaults</Text>
                        </ActionButton>
                        <AlertDialog
                            title="Reset Settings"
                            variant="destructive"
                            primaryActionLabel="Reset"
                            cancelLabel="Cancel"
                            onPrimaryAction={handleResetSettings}
                        >
                            Are you sure you want to reset all settings to their default values? This action cannot be undone.
                        </AlertDialog>
                    </DialogTrigger>
                </ButtonGroup>
            </Flex>

            {/* Unsaved Changes Alert */}
            {hasChanges && (
                <Well variant="notice">
                    <CloseCircle />
                    <Text>You have unsaved changes. Don't forget to save your configuration.</Text>
                </Well>
            )}

            <Grid columns="300px 1fr" gap="size-400">
                {/* Settings Navigation */}
                <View backgroundColor="gray-100" padding="size-300" borderRadius="medium">
                    <Flex direction="column" gap="size-200">
                        <Heading level={3}>Configuration</Heading>

                        {settingsSections.map((section) => (
                            <ActionButton
                                key={section.id}
                                onPress={() => setSelectedSection(section.id)}
                                isQuiet={selectedSection !== section.id}
                                justifyContent="start"
                                width="100%"
                            >
                                {section.icon}
                                <Text>{section.label}</Text>
                            </ActionButton>
                        ))}
                    </Flex>
                </View>

                {/* Settings Content */}
                <View backgroundColor="gray-50" padding="size-400" borderRadius="medium">
                    {renderSettingsContent()}
                </View>
            </Grid>

            {/* AI Configuration Assistant */}
            <View
                backgroundColor="blue-100"
                borderWidth="thin"
                borderColor="blue-300"
                borderRadius="medium"
                padding="size-300"
            >
                <Heading level={3} marginBottom="size-200">🤖 Adobe AI Configuration Assistant</Heading>
                <Grid columns="repeat(2, 1fr)" gap="size-300">
                    <Flex direction="column" gap="size-150">
                        <Text><strong>• Smart Recommendations:</strong> Based on your test patterns, consider increasing parallel execution to 7 tests</Text>
                        <Text><strong>• Performance Optimization:</strong> Memory threshold at 80% is optimal for your current device fleet</Text>
                        <Text><strong>• Cost Optimization:</strong> BrowserStack usage can be reduced by 25% with better device rotation</Text>
                    </Flex>
                    <Flex direction="column" gap="size-150">
                        <Text><strong>• Security Advisory:</strong> API key rotation is due in 15 days - auto-rotation is recommended</Text>
                        <Text><strong>• Integration Health:</strong> All integrations are healthy and performing optimally</Text>
                        <Text><strong>• Configuration Score:</strong> Your current configuration scores 94/100 for efficiency</Text>
                    </Flex>
                </Grid>
            </View>
        </Flex>
    );
}; 