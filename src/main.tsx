import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider, defaultTheme } from '@adobe/react-spectrum';
import App from './App';

// Create root element
const root = ReactDOM.createRoot(
    document.getElementById('root') as HTMLElement
);

// Render app with Spectrum provider
root.render(
    <React.StrictMode>
        <Provider
            theme={defaultTheme}
            colorScheme="light"
            locale="en-US"
            UNSAFE_style={{
                height: '100vh',
                width: '100%',
                margin: 0,
                padding: 0
            }}
        >
            <App />
        </Provider>
    </React.StrictMode>
); 