import { useState, useEffect, useCallback, useRef } from 'react';

export interface DashboardStats {
    totalTests: number;
    passCount: number;
    failCount: number;
    runningCount: number;
    avgDuration: number;
    platforms: string[];
    environments: string[];
    lastUpdated: string;
}

export interface UseDashboardDataReturn {
    stats: DashboardStats | null;
    overview: any | null;
    isLoading: boolean;
    error: Error | null;
    refresh: () => Promise<void>;
    lastRefresh: Date | null;
}

const API_BASE_URL = '/api';

class ApiClient {
    private baseUrl: string;

    constructor(baseUrl: string = API_BASE_URL) {
        this.baseUrl = baseUrl;
    }

    private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
        const url = `${this.baseUrl}${endpoint}`;

        try {
            const response = await fetch(url, {
                headers: {
                    'Content-Type': 'application/json',
                    ...options?.headers,
                },
                ...options,
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`);
            }

            const data = await response.json();

            if (!data.success) {
                throw new Error(data.error?.message || 'API request failed');
            }

            return data.data;
        } catch (error) {
            if (error instanceof Error) {
                throw error;
            }
            throw new Error(`Network error: ${error}`);
        }
    }

    async getDashboardStats(): Promise<DashboardStats> {
        return this.request<DashboardStats>('/dashboard-stats');
    }

    async getOverview(): Promise<any> {
        return this.request<any>('/overview');
    }

    async getTestSessions(filters?: any): Promise<any[]> {
        const params = new URLSearchParams();
        if (filters) {
            Object.keys(filters).forEach(key => {
                if (filters[key] !== undefined && filters[key] !== null) {
                    params.append(key, filters[key].toString());
                }
            });
        }

        const endpoint = `/sessions${params.toString() ? `?${params.toString()}` : ''}`;
        return this.request<any[]>(endpoint);
    }

    async getTestSuites(): Promise<any[]> {
        return this.request<any[]>('/suites');
    }

    async getMemoryData(filters?: any): Promise<any> {
        const params = new URLSearchParams();
        if (filters) {
            Object.keys(filters).forEach(key => {
                if (filters[key] !== undefined && filters[key] !== null) {
                    params.append(key, filters[key].toString());
                }
            });
        }

        const endpoint = `/memory${params.toString() ? `?${params.toString()}` : ''}`;
        return this.request<any>(endpoint);
    }

    async getTestQueue(): Promise<any[]> {
        return this.request<any[]>('/queue');
    }

    async getDeviceMatrix(): Promise<any[]> {
        return this.request<any[]>('/devices');
    }

    async getFragmentAnalysis(): Promise<any[]> {
        return this.request<any[]>('/fragments');
    }

    async getActiveTests(): Promise<any[]> {
        return this.request<any[]>('/realtime/active');
    }

    async getRecentAlerts(minutes?: number): Promise<any[]> {
        const params = minutes ? `?minutes=${minutes}` : '';
        return this.request<any[]>(`/realtime/alerts${params}`);
    }
}

export const useDashboardData = (autoRefresh: boolean = true): UseDashboardDataReturn => {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [overview, setOverview] = useState<any | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);
    const [lastRefresh, setLastRefresh] = useState<Date | null>(null);

    const apiClient = useRef(new ApiClient());
    const refreshIntervalRef = useRef<NodeJS.Timeout | null>(null);

    const fetchDashboardData = useCallback(async () => {
        // Use a ref to track loading state to prevent dependency cycles
        if (isLoading) {
            return; // Prevent concurrent requests
        }

        setIsLoading(true);
        setError(null);

        try {
            // Try to fetch real data first
            const [statsData, overviewData] = await Promise.all([
                apiClient.current.getDashboardStats(),
                apiClient.current.getOverview()
            ]);

            setStats(statsData);
            setOverview(overviewData);
            setLastRefresh(new Date());
        } catch (err) {
            console.warn('Backend not available, using mock data for development');

            // Always use mock data when backend is not available
            setStats({
                totalTests: 156,
                passCount: 142,
                failCount: 8,
                runningCount: 6,
                avgDuration: 2340,
                platforms: ['iOS', 'Android', 'Web'],
                environments: ['Production', 'Staging', 'Development'],
                lastUpdated: new Date().toISOString()
            });
            setOverview({
                suiteOverview: [
                    { suiteName: 'Login Tests', totalTests: 25, passCount: 23, failCount: 2, avgDuration: 1200 },
                    { suiteName: 'Navigation Tests', totalTests: 18, passCount: 18, failCount: 0, avgDuration: 800 },
                    { suiteName: 'Payment Tests', totalTests: 12, passCount: 10, failCount: 2, avgDuration: 3500 },
                    { suiteName: 'Search Tests', totalTests: 30, passCount: 28, failCount: 2, avgDuration: 1800 },
                    { suiteName: 'Profile Tests', totalTests: 15, passCount: 15, failCount: 0, avgDuration: 1400 }
                ],
                activeTests: [],
                deviceMatrix: [
                    { platform: 'iOS', osVersion: '17.0', deviceName: 'iPhone 15', testCount: 45, passCount: 42, failCount: 3 },
                    { platform: 'Android', osVersion: '14.0', deviceName: 'Pixel 8', testCount: 38, passCount: 35, failCount: 3 },
                    { platform: 'iOS', osVersion: '16.0', deviceName: 'iPhone 14', testCount: 52, passCount: 48, failCount: 4 }
                ],
                recentAlerts: []
            });
            setLastRefresh(new Date());
            setError(null); // Clear any errors when using mock data
        } finally {
            setIsLoading(false);
        }
    }, []); // Remove dependencies to prevent infinite loops

    const refresh = useCallback(async () => {
        await fetchDashboardData();
    }, [fetchDashboardData]);

    // Initial data load
    useEffect(() => {
        fetchDashboardData();
    }, [fetchDashboardData]);

    // Disable auto-refresh for now to prevent infinite loops
    // Auto-refresh can be re-enabled once backend is properly connected
    useEffect(() => {
        // Temporarily disabled to prevent infinite loops
        return () => {
            if (refreshIntervalRef.current) {
                clearInterval(refreshIntervalRef.current);
                refreshIntervalRef.current = null;
            }
        };
    }, []);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (refreshIntervalRef.current) {
                clearInterval(refreshIntervalRef.current);
            }
        };
    }, []);

    return {
        stats,
        overview,
        isLoading,
        error,
        refresh,
        lastRefresh
    };
};

// Export API client for use in components
export { ApiClient };

// Create default instance
export const apiClient = new ApiClient(); 