import React, { useContext, createContext } from 'react';
import { useAccount, useWalletClient, usePublicClient, useWriteContract, useReadContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther, formatEther } from 'viem';
import { contractAddress, contractABI } from './constants'; // We will create this

const StateContext = createContext();

export const StateContextProvider = ({ children }) => {
    const { address } = useAccount();
    const { data: walletClient } = useWalletClient();
    const publicClient = usePublicClient();
    const { writeContractAsync } = useWriteContract();

    const publishCampaign = async (form) => {
        try {
            const data = await writeContractAsync({
                address: contractAddress,
                abi: contractABI,
                functionName: 'createCampaign',
                args: [
                    address, // owner
                    form.title, // title
                    form.description, // description
                    parseEther(form.target), // target
                    Math.floor(new Date(form.deadline).getTime() / 1000), // deadline
                    form.image // image
                ],
            });

            console.log("contract call success", data)
        } catch (error) {
            console.log("contract call failure", error)
        }
    }

    const getCampaigns = async () => {
        try {
            const campaigns = await publicClient.readContract({
                address: contractAddress,
                abi: contractABI,
                functionName: 'getCampaigns'
            });

            const parsedCampaigns = campaigns.map((campaign, i) => ({
                owner: campaign.owner,
                title: campaign.title,
                description: campaign.description,
                target: formatEther(campaign.target),
                deadline: Number(campaign.deadline),
                amountCollected: formatEther(campaign.amountCollected),
                image: campaign.image,
                pId: i,
                claimed: campaign.claimed
            }));

            return parsedCampaigns;
        } catch (error) {
            console.log("Error fetching campaigns", error);
            return [];
        }
    }

    const getUserCampaigns = async () => {
        const allCampaigns = await getCampaigns();
        const filteredCampaigns = allCampaigns.filter((campaign) => campaign.owner === address);
        return filteredCampaigns;
    }

    const donate = async (pId, amount) => {
        const data = await writeContractAsync({
            address: contractAddress,
            abi: contractABI,
            functionName: 'donateToCampaign',
            args: [pId],
            value: parseEther(amount)
        });

        return data;
    }

    const getDonations = async (pId) => {
        const donations = await publicClient.readContract({
            address: contractAddress,
            abi: contractABI,
            functionName: 'getDonators',
            args: [pId]
        });

        const numberOfDonations = donations[0].length;
        const parsedDonations = [];

        for (let i = 0; i < numberOfDonations; i++) {
            parsedDonations.push({
                donator: donations[0][i],
                donation: formatEther(donations[1][i])
            })
        }

        return parsedDonations;
    }

    const refund = async (pId) => {
        const data = await writeContractAsync({
            address: contractAddress,
            abi: contractABI,
            functionName: 'refund',
            args: [pId],
        });
        return data;
    }

    const withdraw = async (pId) => {
        const data = await writeContractAsync({
            address: contractAddress,
            abi: contractABI,
            functionName: 'withdraw',
            args: [pId],
        });
        return data;
    }

    return (
        <StateContext.Provider
            value={{
                address,
                contractAddress,
                publishCampaign,
                getCampaigns,
                getUserCampaigns,
                donate,
                getDonations,
                refund,
                withdraw
            }}
        >
            {children}
        </StateContext.Provider>
    )
}

export const useStateContext = () => useContext(StateContext);
