import React, { useState } from 'react';
import {
    Flex,
    View,
    Text,
    ActionButton,
    MenuTrigger,
    Menu,
    Item,
    Avatar,
    Divider,
    Badge,
    Picker
} from '@adobe/react-spectrum';
import User from '@spectrum-icons/workflow/User';
import Bell from '@spectrum-icons/workflow/Bell';
import Settings from '@spectrum-icons/workflow/Settings';
import LogOut from '@spectrum-icons/workflow/LogOut';
import Help from '@spectrum-icons/workflow/Help';

interface TopNavbarProps {
    environment?: string;
    onEnvironmentChange?: (env: string) => void;
}

// Adobe Logo SVG Component
const AdobeLogo: React.FC<{ width?: number; height?: number }> = ({
    width = 64,
    height = 35
}) => (
    <svg
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        id="Layer_1"
        viewBox="0 0 64.57 35"
        width={width}
        height={height}
        style={{ display: 'block' }}
    >
        <defs>
            <style>{`.cls-1{fill: #eb1000;}`}</style>
        </defs>
        <path
            className="cls-1"
            d="M6.27,10.22h4.39l6.2,14.94h-4.64l-3.92-9.92-2.59,6.51h3.08l1.23,3.41H0l6.27-14.94ZM22.03,13.32c.45,0,.94.04,1.43.16v-3.7h3.88v14.72c-.89.4-2.81.89-4.73.89-3.48,0-6.47-1.98-6.47-5.93s2.88-6.13,5.89-6.13ZM22.52,22.19c.36,0,.65-.07.94-.16v-5.42c-.29-.11-.58-.16-.96-.16-1.27,0-2.45.94-2.45,2.92s1.2,2.81,2.47,2.81ZM34.25,13.32c3.23,0,5.98,2.18,5.98,6.02s-2.74,6.02-5.98,6.02-6-2.18-6-6.02,2.72-6.02,6-6.02ZM34.25,22.13c1.11,0,2.14-.89,2.14-2.79s-1.03-2.79-2.14-2.79-2.12.89-2.12,2.79.96,2.79,2.12,2.79ZM41.16,9.78h3.9v3.7c.47-.09.96-.16,1.45-.16,3.03,0,5.84,1.98,5.84,5.86,0,4.1-2.99,6.18-6.53,6.18-1.52,0-3.46-.31-4.66-.87v-14.72ZM45.91,22.17c1.34,0,2.56-.96,2.56-2.94,0-1.85-1.2-2.72-2.5-2.72-.36,0-.65.04-.91.16v5.35c.22.09.51.16.85.16ZM58.97,13.32c2.92,0,5.6,1.87,5.6,5.64,0,.51-.02,1-.09,1.49h-7.27c.4,1.32,1.56,1.94,3.01,1.94,1.18,0,2.27-.29,3.5-.82v2.97c-1.14.58-2.5.82-3.9.82-3.7,0-6.58-2.23-6.58-6.02s2.61-6.02,5.73-6.02ZM60.93,18.02c-.2-1.27-1.05-1.78-1.92-1.78s-1.58.54-1.87,1.78h3.79Z"
        />
    </svg>
);

export const TopNavbar: React.FC<TopNavbarProps> = ({
    environment = 'production',
    onEnvironmentChange
}) => {
    const [notifications] = useState(3); // Mock notification count

    const handleSignOut = () => {
        console.log('Okta sign out triggered');
        // In a real app, this would trigger Okta sign-out
    };

    const handleNotifications = () => {
        console.log('View notifications');
    };

    const handleHelp = () => {
        console.log('Open help');
    };

    const getEnvironmentBadgeVariant = (env: string) => {
        switch (env) {
            case 'production': return 'positive';
            case 'staging': return 'info';
            case 'development': return 'neutral';
            default: return 'neutral';
        }
    };

    return (
        <View
            backgroundColor="gray-50"
            borderBottomWidth="thin"
            borderBottomColor="gray-300"
            height="size-800"
            UNSAFE_style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1001,
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
            }}
        >
            <Flex
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                height="100%"
                paddingX="size-300"
            >
                {/* Left Side - Adobe Logo & Branding */}
                <Flex alignItems="center" gap="size-300">
                    {/* Adobe Logo */}
                    <View
                        UNSAFE_style={{
                            padding: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <AdobeLogo width={58} height={32} />
                    </View>

                    <Divider orientation="vertical" size="S" />

                    <Flex direction="column">
                        <Text UNSAFE_style={{ fontWeight: 600, fontSize: '16px' }}>
                            Express Mobile Foundation
                        </Text>
                        <Text UNSAFE_style={{ fontSize: '12px', color: 'var(--spectrum-global-color-gray-600)' }}>
                            XScript Test Analytics Dashboard
                        </Text>
                    </Flex>
                </Flex>

                {/* Center - Environment Picker */}
                <Flex alignItems="center" gap="size-200">
                    <Text UNSAFE_style={{ fontSize: '14px', fontWeight: 500 }}>
                        Environment:
                    </Text>
                    <Picker
                        aria-label="Select environment"
                        selectedKey={environment}
                        onSelectionChange={(key) => onEnvironmentChange?.(key as string)}
                        width="size-1600"
                        UNSAFE_style={{ minWidth: '140px' }}
                    >
                        <Item key="production">Production</Item>
                        <Item key="staging">Staging</Item>
                        <Item key="development">Development</Item>
                    </Picker>
                    <Badge variant={getEnvironmentBadgeVariant(environment) as any}>
                        {environment.charAt(0).toUpperCase() + environment.slice(1)}
                    </Badge>
                </Flex>

                {/* Right Side - User Actions */}
                <Flex alignItems="center" gap="size-200">
                    {/* Notifications */}
                    <ActionButton
                        isQuiet
                        onPress={handleNotifications}
                        UNSAFE_style={{ position: 'relative' }}
                    >
                        <Bell />
                        {notifications > 0 && (
                            <View
                                UNSAFE_style={{
                                    position: 'absolute',
                                    top: '6px',
                                    right: '6px',
                                    width: '16px',
                                    height: '16px',
                                    backgroundColor: '#FF0000',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white',
                                    fontSize: '10px',
                                    fontWeight: 'bold'
                                }}
                            >
                                {notifications}
                            </View>
                        )}
                    </ActionButton>

                    {/* Help */}
                    <ActionButton isQuiet onPress={handleHelp}>
                        <Help />
                    </ActionButton>

                    <Divider orientation="vertical" size="S" />

                    {/* User Menu - Mock Okta Integration */}
                    <MenuTrigger>
                        <ActionButton isQuiet>
                            <Flex alignItems="center" gap="size-100">
                                <Avatar
                                    src="https://i.pravatar.cc/40?img=1"
                                    alt="User Avatar"
                                    size="avatar-size-300"
                                />
                                <Flex direction="column" alignItems="start">
                                    <Text UNSAFE_style={{ fontSize: '14px', fontWeight: 500 }}>
                                        John Doe
                                    </Text>
                                    <Text UNSAFE_style={{ fontSize: '11px', color: 'var(--spectrum-global-color-gray-600)' }}>
                                        john.doe@adobe.com
                                    </Text>
                                </Flex>
                            </Flex>
                        </ActionButton>
                        <Menu onAction={(key) => {
                            if (key === 'signOut') {
                                handleSignOut();
                            } else if (key === 'profile') {
                                console.log('View profile');
                            } else if (key === 'settings') {
                                console.log('Open settings');
                            }
                        }}>
                            <Item key="profile" textValue="My Profile">
                                <User />
                                <Text>My Profile</Text>
                            </Item>
                            <Item key="settings" textValue="Account Settings">
                                <Settings />
                                <Text>Account Settings</Text>
                            </Item>
                            <Item key="divider" textValue="">
                                <Divider />
                            </Item>
                            <Item key="signOut" textValue="Sign Out">
                                <LogOut />
                                <Text>Sign Out (Okta)</Text>
                            </Item>
                        </Menu>
                    </MenuTrigger>

                    {/* Okta Badge */}
                    <View
                        UNSAFE_style={{
                            padding: '4px 8px',
                            backgroundColor: 'var(--spectrum-global-color-blue-100)',
                            borderRadius: '12px',
                            border: '1px solid var(--spectrum-global-color-blue-300)'
                        }}
                    >
                        <Text UNSAFE_style={{
                            fontSize: '10px',
                            fontWeight: 600,
                            color: 'var(--spectrum-global-color-blue-700)'
                        }}>
                            OKTA SSO
                        </Text>
                    </View>
                </Flex>
            </Flex>
        </View>
    );
}; 