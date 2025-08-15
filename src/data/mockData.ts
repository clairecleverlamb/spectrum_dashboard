// Mock data for XScript Dashboard - Based on real report server structure

// Time utilities
const now = Date.now();
const hoursAgo = (hours: number) => now - (hours * 60 * 60 * 1000);
const daysAgo = (days: number) => now - (days * 24 * 60 * 60 * 1000);

// Comprehensive test names from production XScript system
export const productionTestNames = [
    "create-doc-and-back-home",
    "honeydew-memory-audit-smoke",
    "add-100-text",
    "add-50-text",
    "add-text-50",
    "adjust-image-contrast-50",
    "adjust-image-contrastx100",
    "adjust-image-contrastx50",
    "adjust-image-transform-scale-100",
    "adjust-image-transform-scale-50",
    "adjust-text-line-space-100",
    "adjust-text-line-space-50",
    "adjust-text-size-100",
    "adjust-text-size-50",
    "change-text-color-100",
    "change-text-color-50",
    "corp-image-x200",
    "corp-imagex200",
    "create_square",
    "create-a-multi-page-document-@regression",
    "create-doc-and-back-home-100",
    "create-doc-and-back-home-50",
    "create-doc-and-back-home-50-ja-jp",
    "crop-image-100",
    "crop-imagex100",
    "crop-imagex200",
    "deeplink-switch",
    "download-pdf",
    "download-png",
    "duplicate-page-in-multi-page-view-100",
    "duplicate-page-in-multi-page-view-50",
    "editor-idle",
    "element-click-search",
    "en20",
    "en7",
    "explore-click-filter",
    "explore-with-filter",
    "font-open-recommended-and-close-100",
    "font-open-recommended-and-close-50",
    "font-open-recommended-similar-and-select-font-100",
    "agundayao",
    "deep-link",
    "deep-link-app-running",
    "deep-link-launch",
    "ga-workflow",
    "honeydew",
    "honeydew-memory-audittests",
    "honeydew-memory-audittests-font",
    "honeydew-memory-audittests-gen-ai",
    "honeydew-memory-audittests-ja-jp",
    "honeydew-memory-audittests-panels",
    "honeydew-memory-audittests-quick-actions",
    "honeydew-memory-audittests-quick-actions-ja-jp",
    "idle",
    "load",
    "Load Test",
    "Manual Testing",
    "memory-audit-smoke",
    "memory-audittests",
    "memory-audittests-font",
    "memory-audittests-gen-ai",
    "memory-audittests-panels",
    "memory-audittests-quick-actions",
    "memory-audittests-quick-actions",
    "No Suite (createTest)",
    "public-beta-workflow",
    "simple debug",
    "simpson-debugging",
    "simpson-debugging-3",
    "simpson-debugging-3.1",
    "simpson-debugging-3.3",
    "simpson-debugging-three.1",
    "simpson-debugging-three.3",
    "simpson-debugging-tree.1",
    "simpson-debugging-tree.3",
    "suite not created properly (createCpu)",
    "suite not created properly (createMemory)",
    "suite not created properly (setHighMemoryForTest)"
];

// Test Sessions - matching report server session structure
export const mockTestSessions = [
    {
        id: "session_2024070115231",
        startTime: hoursAgo(2),
        endTime: hoursAgo(1.5),
        status: "completed",
        platform: "iOS",
        deviceModel: "iPhone 15 Pro",
        osVersion: "17.5.1",
        suiteCount: 6,
        testCount: 47,
        passCount: 43,
        failCount: 4,
        crashCount: 0,
        executionTime: 1800000, // 30 minutes
        memoryPeak: 512 * 1024 * 1024, // 512MB
        cpuPeak: 85.4
    },
    {
        id: "session_2024070114156",
        startTime: hoursAgo(4),
        endTime: hoursAgo(3.2),
        status: "completed",
        platform: "Android",
        deviceModel: "Samsung Galaxy S24",
        osVersion: "14.0",
        suiteCount: 5,
        testCount: 38,
        passCount: 35,
        failCount: 2,
        crashCount: 1,
        executionTime: 2400000, // 40 minutes
        memoryPeak: 768 * 1024 * 1024, // 768MB
        cpuPeak: 92.1
    },
    {
        id: "session_2024070113045",
        startTime: hoursAgo(6),
        endTime: hoursAgo(5.5),
        status: "completed",
        platform: "iOS",
        deviceModel: "iPad Pro",
        osVersion: "17.5.1",
        suiteCount: 4,
        testCount: 32,
        passCount: 29,
        failCount: 3,
        crashCount: 0,
        executionTime: 1500000, // 25 minutes
        memoryPeak: 1024 * 1024 * 1024, // 1GB
        cpuPeak: 76.8
    },
    {
        id: "session_2024070112012",
        startTime: hoursAgo(8),
        endTime: null, // Currently running
        status: "running",
        platform: "Android",
        deviceModel: "Google Pixel 8",
        osVersion: "14.0",
        suiteCount: 5,
        testCount: 28, // In progress
        passCount: 25,
        failCount: 1,
        crashCount: 0,
        executionTime: null,
        memoryPeak: 456 * 1024 * 1024, // 456MB
        cpuPeak: 68.3
    }
];

// Comprehensive Test Suites - based on real XScript patterns
export const mockTestSuites = [
    {
        id: "suite_login_auth",
        suiteName: "Login & Authentication",
        description: "Core authentication flows and login scenarios",
        totalTests: 34,
        passCount: 31,
        failCount: 2,
        crashCount: 1,
        skipCount: 0,
        avgExecutionTime: 45000, // 45 seconds
        lastRun: hoursAgo(2),
        priority: "critical",
        fragments: ["login_form", "oauth_flow", "biometric_auth", "password_reset"],
        platforms: ["iOS", "Android", "Web"],
        devices: ["iPhone 15 Pro", "Samsung Galaxy S24", "Google Pixel 8"],
        memoryUsage: {
            avg: 128 * 1024 * 1024,
            peak: 256 * 1024 * 1024
        },
        cpuUsage: {
            avg: 35.2,
            peak: 78.9
        }
    },
    {
        id: "suite_editor_core",
        suiteName: "Express Editor Core",
        description: "Core editing functionality and canvas interactions",
        totalTests: 67,
        passCount: 63,
        failCount: 3,
        crashCount: 1,
        skipCount: 0,
        avgExecutionTime: 120000, // 2 minutes
        lastRun: hoursAgo(1.5),
        priority: "critical",
        fragments: ["canvas_operations", "text_editing", "image_manipulation", "layer_management"],
        platforms: ["iOS", "Android"],
        devices: ["iPhone 15 Pro", "iPad Pro", "Samsung Galaxy S24", "Samsung Galaxy Tab S9"],
        memoryUsage: {
            avg: 512 * 1024 * 1024,
            peak: 1024 * 1024 * 1024
        },
        cpuUsage: {
            avg: 68.4,
            peak: 95.2
        }
    },
    {
        id: "suite_template_gallery",
        suiteName: "Template Gallery",
        description: "Template browsing, search, and selection flows",
        totalTests: 28,
        passCount: 26,
        failCount: 2,
        crashCount: 0,
        skipCount: 0,
        avgExecutionTime: 35000, // 35 seconds
        lastRun: hoursAgo(3),
        priority: "high",
        fragments: ["template_grid", "search_filters", "category_navigation", "template_preview"],
        platforms: ["iOS", "Android", "Web"],
        devices: ["iPhone 15 Pro", "Samsung Galaxy S24", "Google Pixel 8"],
        memoryUsage: {
            avg: 256 * 1024 * 1024,
            peak: 512 * 1024 * 1024
        },
        cpuUsage: {
            avg: 42.1,
            peak: 71.6
        }
    },
    {
        id: "suite_asset_mgmt",
        suiteName: "Asset Upload & Management",
        description: "File upload, asset library, and media management",
        totalTests: 19,
        passCount: 17,
        failCount: 1,
        crashCount: 1,
        skipCount: 0,
        avgExecutionTime: 75000, // 1 minute 15 seconds
        lastRun: hoursAgo(4),
        priority: "high",
        fragments: ["file_upload", "image_processing", "video_handling", "cloud_sync"],
        platforms: ["iOS", "Android"],
        devices: ["iPhone 15 Pro", "Samsung Galaxy S24", "Google Pixel 8"],
        memoryUsage: {
            avg: 384 * 1024 * 1024,
            peak: 768 * 1024 * 1024
        },
        cpuUsage: {
            avg: 55.8,
            peak: 89.3
        }
    },
    {
        id: "suite_export_share",
        suiteName: "Export & Share",
        description: "Export functionality and social sharing features",
        totalTests: 23,
        passCount: 21,
        failCount: 2,
        crashCount: 0,
        skipCount: 0,
        avgExecutionTime: 90000, // 1 minute 30 seconds
        lastRun: hoursAgo(5),
        priority: "medium",
        fragments: ["export_formats", "social_sharing", "cloud_upload", "print_options"],
        platforms: ["iOS", "Android", "Web"],
        devices: ["iPhone 15 Pro", "Samsung Galaxy S24", "iPad Pro"],
        memoryUsage: {
            avg: 312 * 1024 * 1024,
            peak: 624 * 1024 * 1024
        },
        cpuUsage: {
            avg: 48.7,
            peak: 82.4
        }
    },
    {
        id: "suite_navigation",
        suiteName: "Navigation & Deep Links",
        description: "App navigation flows and deep link handling",
        totalTests: 15,
        passCount: 14,
        failCount: 1,
        crashCount: 0,
        skipCount: 0,
        avgExecutionTime: 25000, // 25 seconds
        lastRun: hoursAgo(6),
        priority: "medium",
        fragments: ["deep_links", "tab_navigation", "back_button", "external_links"],
        platforms: ["iOS", "Android"],
        devices: ["iPhone 15 Pro", "Samsung Galaxy S24", "Google Pixel 8"],
        memoryUsage: {
            avg: 128 * 1024 * 1024,
            peak: 256 * 1024 * 1024
        },
        cpuUsage: {
            avg: 28.3,
            peak: 54.7
        }
    }
];

// Recent Test Results - with detailed execution data using production test names
export const mockRecentTests = [
    {
        id: "test_login_oauth_001",
        testName: "create-doc-and-back-home",
        suiteName: "Login & Authentication",
        sessionId: "session_2024070115231",
        status: "pass",
        platform: "iOS",
        device: "iPhone 15 Pro",
        osVersion: "17.5.1",
        duration: 43200, // 43.2 seconds
        memoryPeak: 128 * 1024 * 1024,
        cpuPeak: 45.6,
        startTime: hoursAgo(2),
        endTime: hoursAgo(1.9),
        fragments: ["oauth_init", "google_auth", "token_validation", "user_profile"],
        errors: [],
        screenshots: 12,
        networkRequests: 8
    },
    {
        id: "test_editor_canvas_002",
        testName: "honeydew-memory-audit-smoke",
        suiteName: "Express Editor Core",
        sessionId: "session_2024070115231",
        status: "pass",
        platform: "iOS",
        device: "iPhone 15 Pro",
        osVersion: "17.5.1",
        duration: 67800, // 67.8 seconds
        memoryPeak: 512 * 1024 * 1024,
        cpuPeak: 78.9,
        startTime: hoursAgo(1.8),
        endTime: hoursAgo(1.7),
        fragments: ["canvas_init", "pan_gesture", "zoom_gesture", "boundary_check"],
        errors: [],
        screenshots: 18,
        networkRequests: 3
    },
    {
        id: "test_template_search_003",
        testName: "adjust-image-contrast-50",
        suiteName: "Template Gallery",
        sessionId: "session_2024070114156",
        status: "fail",
        platform: "Android",
        device: "Samsung Galaxy S24",
        osVersion: "14.0",
        duration: 89200, // 89.2 seconds (failed)
        memoryPeak: 256 * 1024 * 1024,
        cpuPeak: 62.3,
        startTime: hoursAgo(3.5),
        endTime: hoursAgo(3.4),
        fragments: ["search_init", "filter_apply", "results_display"],
        errors: [
            {
                message: "Network timeout during template fetch",
                timestamp: hoursAgo(3.42),
                fragment: "results_display",
                severity: "high"
            }
        ],
        screenshots: 15,
        networkRequests: 24
    },
    {
        id: "test_asset_upload_004",
        testName: "crop-image-100",
        suiteName: "Asset Upload & Management",
        sessionId: "session_2024070114156",
        status: "running",
        platform: "Android",
        device: "Samsung Galaxy S24",
        osVersion: "14.0",
        duration: null, // Still running
        memoryPeak: 768 * 1024 * 1024,
        cpuPeak: 85.4,
        startTime: hoursAgo(0.5),
        endTime: null,
        fragments: ["file_select", "image_processing", "upload_progress"],
        errors: [],
        screenshots: 8,
        networkRequests: 15
    },
    {
        id: "test_export_pdf_005",
        testName: "download-pdf",
        suiteName: "Export & Share",
        sessionId: "session_2024070113045",
        status: "pass",
        platform: "iOS",
        device: "iPad Pro",
        osVersion: "17.5.1",
        duration: 125400, // 2 minutes 5 seconds
        memoryPeak: 1024 * 1024 * 1024,
        cpuPeak: 92.7,
        startTime: hoursAgo(5.8),
        endTime: hoursAgo(5.6),
        fragments: ["export_init", "pdf_generation", "quality_check", "file_save"],
        errors: [],
        screenshots: 6,
        networkRequests: 2
    },
    {
        id: "test_deeplink_006",
        testName: "deeplink-switch",
        suiteName: "Navigation & Deep Links",
        sessionId: "session_2024070113045",
        status: "pass",
        platform: "iOS",
        device: "iPad Pro",
        osVersion: "17.5.1",
        duration: 18900, // 18.9 seconds
        memoryPeak: 156 * 1024 * 1024,
        cpuPeak: 34.2,
        startTime: hoursAgo(6.2),
        endTime: hoursAgo(6.1),
        fragments: ["link_parse", "navigation", "template_load"],
        errors: [],
        screenshots: 4,
        networkRequests: 6
    }
];

// Device Matrix - comprehensive device coverage
export const mockDeviceMatrix = [
    {
        id: "device_iphone15pro",
        deviceName: "iPhone 15 Pro",
        platform: "iOS",
        osVersion: "17.5.1",
        status: "online",
        lastActivity: hoursAgo(0.5),
        totalTests: 156,
        passRate: 94.2,
        avgExecutionTime: 65000,
        memoryAvg: 384 * 1024 * 1024,
        cpuAvg: 52.8,
        connectivity: "5G",
        batteryLevel: 87,
        currentSuite: "Express Editor Core",
        isActive: true
    },
    {
        id: "device_galaxys24",
        deviceName: "Samsung Galaxy S24",
        platform: "Android",
        osVersion: "14.0",
        status: "online",
        lastActivity: hoursAgo(0.3),
        totalTests: 142,
        passRate: 91.5,
        avgExecutionTime: 78000,
        memoryAvg: 456 * 1024 * 1024,
        cpuAvg: 58.3,
        connectivity: "5G",
        batteryLevel: 92,
        currentSuite: "Asset Upload & Management",
        isActive: true
    },
    {
        id: "device_pixel8",
        deviceName: "Google Pixel 8",
        platform: "Android",
        osVersion: "14.0",
        status: "online",
        lastActivity: hoursAgo(1.2),
        totalTests: 128,
        passRate: 89.8,
        avgExecutionTime: 71000,
        memoryAvg: 412 * 1024 * 1024,
        cpuAvg: 55.7,
        connectivity: "WiFi",
        batteryLevel: 76,
        currentSuite: null,
        isActive: false
    },
    {
        id: "device_ipadpro",
        deviceName: "iPad Pro",
        platform: "iOS",
        osVersion: "17.5.1",
        status: "online",
        lastActivity: hoursAgo(2.1),
        totalTests: 89,
        passRate: 96.6,
        avgExecutionTime: 85000,
        memoryAvg: 768 * 1024 * 1024,
        cpuAvg: 48.9,
        connectivity: "WiFi",
        batteryLevel: 94,
        currentSuite: null,
        isActive: false
    },
    {
        id: "device_galaxytabs9",
        deviceName: "Samsung Galaxy Tab S9",
        platform: "Android",
        osVersion: "14.0",
        status: "offline",
        lastActivity: hoursAgo(12),
        totalTests: 67,
        passRate: 88.1,
        avgExecutionTime: 92000,
        memoryAvg: 612 * 1024 * 1024,
        cpuAvg: 51.4,
        connectivity: null,
        batteryLevel: null,
        currentSuite: null,
        isActive: false
    },
    {
        id: "device_iphone14",
        deviceName: "iPhone 14",
        platform: "iOS",
        osVersion: "17.4.1",
        status: "maintenance",
        lastActivity: daysAgo(2),
        totalTests: 234,
        passRate: 92.7,
        avgExecutionTime: 68000,
        memoryAvg: 356 * 1024 * 1024,
        cpuAvg: 56.2,
        connectivity: null,
        batteryLevel: null,
        currentSuite: null,
        isActive: false
    },
    {
        id: "device_oneplus12",
        deviceName: "OnePlus 12",
        platform: "Android",
        osVersion: "14.0",
        status: "online",
        lastActivity: hoursAgo(4.5),
        totalTests: 78,
        passRate: 87.2,
        avgExecutionTime: 74000,
        memoryAvg: 498 * 1024 * 1024,
        cpuAvg: 61.8,
        connectivity: "5G",
        batteryLevel: 68,
        currentSuite: null,
        isActive: false
    }
];

// Test Queue - comprehensive queue management
export const mockTestQueue = [
    {
        id: "queue_001",
        queueName: "Nightly Regression Suite",
        status: "running",
        priority: "high",
        scheduledTime: hoursAgo(-2), // 2 hours from now
        estimatedDuration: 14400000, // 4 hours
        totalTests: 186,
        completedTests: 67,
        failedTests: 3,
        remainingTests: 116,
        currentTest: "OAuth Login Flow - Facebook",
        currentSuite: "Login & Authentication",
        assignedDevices: ["iPhone 15 Pro", "Samsung Galaxy S24", "Google Pixel 8"],
        createdBy: "automation-scheduler",
        tags: ["regression", "nightly", "critical"]
    },
    {
        id: "queue_002",
        queueName: "iOS Performance Tests",
        status: "pending",
        priority: "medium",
        scheduledTime: hoursAgo(-4), // 4 hours from now
        estimatedDuration: 7200000, // 2 hours
        totalTests: 45,
        completedTests: 0,
        failedTests: 0,
        remainingTests: 45,
        currentTest: null,
        currentSuite: null,
        assignedDevices: ["iPhone 15 Pro", "iPad Pro"],
        createdBy: "john.doe@adobe.com",
        tags: ["performance", "ios", "memory"]
    },
    {
        id: "queue_003",
        queueName: "Android UI Automation",
        status: "completed",
        priority: "low",
        scheduledTime: hoursAgo(8),
        estimatedDuration: 3600000, // 1 hour  
        totalTests: 32,
        completedTests: 32,
        failedTests: 2,
        remainingTests: 0,
        currentTest: null,
        currentSuite: null,
        assignedDevices: ["Samsung Galaxy S24", "Google Pixel 8"],
        createdBy: "automation-scheduler",
        tags: ["ui", "android", "smoke"]
    }
];

// Comprehensive Alerts
export const mockAlerts = [
    {
        id: "alert_001",
        type: "performance",
        severity: "high",
        title: "Memory Usage Spike Detected",
        message: "Express Editor Core tests showing 40% increase in memory usage on Android devices",
        timestamp: hoursAgo(1),
        affected: {
            suites: ["Express Editor Core"],
            devices: ["Samsung Galaxy S24", "Google Pixel 8"],
            tests: 12
        },
        metrics: {
            memoryIncrease: "40%",
            baseline: "512MB",
            current: "717MB"
        },
        status: "active",
        acknowledged: false,
        assignee: null
    },
    {
        id: "alert_002",
        type: "failure_rate",
        severity: "medium",
        title: "Template Gallery Tests Failing",
        message: "Template search functionality showing increased failure rate due to network timeouts",
        timestamp: hoursAgo(3),
        affected: {
            suites: ["Template Gallery"],
            devices: ["Samsung Galaxy S24", "OnePlus 12"],
            tests: 8
        },
        metrics: {
            failureRate: "28.6%",
            baseline: "5.2%",
            errorType: "Network timeout"
        },
        status: "investigating",
        acknowledged: true,
        assignee: "alex.grossman@adobe.com"
    },
    {
        id: "alert_003",
        type: "device",
        severity: "low",
        title: "Device Offline",
        message: "Samsung Galaxy Tab S9 has been offline for 12 hours - may need maintenance",
        timestamp: hoursAgo(12),
        affected: {
            devices: ["Samsung Galaxy Tab S9"],
            impact: "Test coverage reduced for tablet scenarios"
        },
        status: "acknowledged",
        acknowledged: true,
        assignee: "device-admin@adobe.com"
    }
];

// Fragment Analysis - test component performance
export const mockFragmentAnalysis = [
    {
        fragmentName: "oauth_flow",
        totalExecutions: 156,
        successRate: 98.7,
        avgExecutionTime: 8500,
        memoryUsage: 64 * 1024 * 1024,
        cpuUsage: 25.4,
        errorCount: 2,
        lastError: hoursAgo(24),
        usedInSuites: ["Login & Authentication", "Navigation & Deep Links"],
        usedInTests: 23
    },
    {
        fragmentName: "canvas_operations",
        totalExecutions: 89,
        successRate: 94.4,
        avgExecutionTime: 15200,
        memoryUsage: 256 * 1024 * 1024,
        cpuUsage: 68.9,
        errorCount: 5,
        lastError: hoursAgo(6),
        usedInSuites: ["Express Editor Core"],
        usedInTests: 34
    },
    {
        fragmentName: "template_grid",
        totalExecutions: 234,
        successRate: 91.5,
        avgExecutionTime: 5600,
        memoryUsage: 128 * 1024 * 1024,
        cpuUsage: 35.7,
        errorCount: 20,
        lastError: hoursAgo(3),
        usedInSuites: ["Template Gallery"],
        usedInTests: 18
    }
];

// Dashboard Stats Summary
export const mockDashboardStats = {
    totalTests: 186,
    runningCount: 3,
    passCount: 172,
    failCount: 11,
    crashCount: 3,
    passRate: 92.5,
    avgExecutionTime: 67800,
    totalDevices: 7,
    onlineDevices: 5,
    offlineDevices: 1,
    maintenanceDevices: 1,
    activeAlerts: 2,
    acknowledgedAlerts: 1,
    totalSuites: 6,
    activeSuites: 2,
    queuedTests: 161,
    completedToday: 234,
    memoryUsage: {
        avg: 412 * 1024 * 1024,
        peak: 1024 * 1024 * 1024
    },
    cpuUsage: {
        avg: 54.7,
        peak: 95.2
    },
    networkRequests: {
        total: 1456,
        failed: 23,
        avgResponseTime: 145
    },
    lastUpdate: now
}; 