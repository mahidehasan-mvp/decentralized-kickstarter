import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WagmiProvider } from 'wagmi';
import { RainbowKitProvider, darkTheme } from '@rainbow-me/rainbowkit';
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { config } from './wagmi';
import { StateContextProvider } from './context';
import '@rainbow-me/rainbowkit/styles.css';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import CreateCampaign from './pages/CreateCampaign';
import CampaignDetails from './pages/CampaignDetails';

const queryClient = new QueryClient();

function App() {
    return (
        <WagmiProvider config={config}>
            <QueryClientProvider client={queryClient}>
                <RainbowKitProvider theme={darkTheme({
                    accentColor: '#1dc071',
                    accentColorForeground: 'white',
                    borderRadius: 'medium',
                })}>
                    <StateContextProvider>
                        <Router>
                            <div className="relative sm:p-8 p-4 bg-[#13131a] min-h-screen flex flex-row">
                                <div className="flex-1 max-sm:w-full max-w-[1280px] mx-auto sm:pr-5">
                                    <div className="mb-20">
                                        <Navbar />
                                    </div>

                                    <Routes>
                                        <Route path="/" element={<Home />} />
                                        <Route path="/create-campaign" element={<CreateCampaign />} />
                                        <Route path="/campaign-details/:id" element={<CampaignDetails />} />
                                    </Routes>
                                </div>
                            </div>
                        </Router>
                    </StateContextProvider>
                </RainbowKitProvider>
            </QueryClientProvider>
        </WagmiProvider>
    );
}

export default App;
