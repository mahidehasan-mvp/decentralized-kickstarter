import React, { useState, useEffect } from 'react'
import { useWatchContractEvent } from 'wagmi';
import { useStateContext } from '../context'
import { contractABI } from '../context/constants';
import DisplayCampaigns from '../components/DisplayCampaigns';

const Home = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [campaigns, setCampaigns] = useState([]);

    const { address, contractAddress, getCampaigns } = useStateContext();

    const fetchCampaigns = async () => {
        setIsLoading(true);
        const data = await getCampaigns();
        setCampaigns(data);
        setIsLoading(false);
    }

    useEffect(() => {
        if (contractAddress) fetchCampaigns();
    }, [address, contractAddress]);

    useWatchContractEvent({
        address: contractAddress,
        abi: contractABI,
        eventName: 'CampaignCreated',
        onLogs(logs) {
            fetchCampaigns();
        },
    });

    return (
        <DisplayCampaigns
            title="All Campaigns"
            isLoading={isLoading}
            campaigns={campaigns}
        />
    )
}

export default Home
