const {
    time,
    loadFixture,
} = require("@nomicfoundation/hardhat-toolbox/network-helpers");
const { anyValue } = require("@nomicfoundation/hardhat-chai-matchers/withArgs");
const { expect } = require("chai");

describe("Crowdfunding", function () {
    async function deployCrowdfundingFixture() {
        const [owner, otherAccount, donor1, donor2] = await ethers.getSigners();

        const Crowdfunding = await ethers.getContractFactory("Crowdfunding");
        const crowdfunding = await Crowdfunding.deploy();

        return { crowdfunding, owner, otherAccount, donor1, donor2 };
    }

    describe("Campaign Creation", function () {
        it("Should create a new campaign with correct values", async function () {
            const { crowdfunding, owner } = await loadFixture(deployCrowdfundingFixture);

            const title = "Test Campaign";
            const description = "Description";
            const target = ethers.parseEther("1");
            const deadline = (await time.latest()) + 3600;
            const image = "image.png";

            await crowdfunding.createCampaign(owner.address, title, description, target, deadline, image);

            const campaign = await crowdfunding.campaigns(0);

            expect(campaign.owner).to.equal(owner.address);
            expect(campaign.title).to.equal(title);
            expect(campaign.target).to.equal(target);
            expect(campaign.deadline).to.equal(deadline);
        });

        it("Should fail if deadline is in the past", async function () {
            const { crowdfunding, owner } = await loadFixture(deployCrowdfundingFixture);
            const deadline = (await time.latest()) - 3600;

            await expect(
                crowdfunding.createCampaign(owner.address, "Title", "Desc", 100, deadline, "img")
            ).to.be.revertedWith("The deadline should be a date in the future.");
        });
    });

    describe("Donations", function () {
        it("Should accept donations and update values", async function () {
            const { crowdfunding, owner, donor1 } = await loadFixture(deployCrowdfundingFixture);

            const target = ethers.parseEther("1");
            const deadline = (await time.latest()) + 3600;
            await crowdfunding.createCampaign(owner.address, "Title", "Desc", target, deadline, "img");

            const donationAmount = ethers.parseEther("0.5");
            await crowdfunding.connect(donor1).donateToCampaign(0, { value: donationAmount });

            const campaign = await crowdfunding.campaigns(0);
            expect(campaign.amountCollected).to.equal(donationAmount);

            const [donators, donations] = await crowdfunding.getDonators(0);
            expect(donators[0]).to.equal(donor1.address);
            expect(donations[0]).to.equal(donationAmount);
        });

        it("Should revert if deadline has passed", async function () {
            const { crowdfunding, owner, donor1 } = await loadFixture(deployCrowdfundingFixture);
            const target = ethers.parseEther("1");
            const deadline = (await time.latest()) + 3600;
            await crowdfunding.createCampaign(owner.address, "Title", "Desc", target, deadline, "img");

            await time.increaseTo(deadline + 1);

            await expect(
                crowdfunding.connect(donor1).donateToCampaign(0, { value: ethers.parseEther("0.5") })
            ).to.be.revertedWith("The deadline has passed.");
        });
    });

    describe("Withdrawals", function () {
        it("Should allow withdrawal if target met", async function () {
            const { crowdfunding, owner, otherAccount } = await loadFixture(deployCrowdfundingFixture);

            const target = ethers.parseEther("1");
            const deadline = (await time.latest()) + 3600;
            await crowdfunding.createCampaign(owner.address, "Title", "Desc", target, deadline, "img");

            await crowdfunding.connect(otherAccount).donateToCampaign(0, { value: target });

            await expect(crowdfunding.withdraw(0)).to.changeEtherBalances(
                [crowdfunding, owner],
                [-target, target]
            );
        });

        it("Should fail if target not met", async function () {
            const { crowdfunding, owner, donor1 } = await loadFixture(deployCrowdfundingFixture);

            const target = ethers.parseEther("1");
            const deadline = (await time.latest()) + 3600;
            await crowdfunding.createCampaign(owner.address, "Title", "Desc", target, deadline, "img");

            await crowdfunding.connect(donor1).donateToCampaign(0, { value: ethers.parseEther("0.5") });

            await expect(crowdfunding.withdraw(0)).to.be.revertedWith("Target not met.");
        });

        it("Should fail if called by non-owner", async function () {
            const { crowdfunding, owner, donor1 } = await loadFixture(deployCrowdfundingFixture);
            const target = ethers.parseEther("1");
            const deadline = (await time.latest()) + 3600;
            await crowdfunding.createCampaign(owner.address, "Title", "Desc", target, deadline, "img");

            await expect(crowdfunding.connect(donor1).withdraw(0)).to.be.revertedWith("Only the owner can withdraw.");
        });
    });

    describe("Refunds", function () {
        it("Should allow refund if deadline passed and target not met", async function () {
            const { crowdfunding, owner, donor1 } = await loadFixture(deployCrowdfundingFixture);

            const target = ethers.parseEther("1");
            const deadline = (await time.latest()) + 3600;
            await crowdfunding.createCampaign(owner.address, "Title", "Desc", target, deadline, "img");

            const donationAmount = ethers.parseEther("0.5");
            await crowdfunding.connect(donor1).donateToCampaign(0, { value: donationAmount });

            await time.increaseTo(deadline + 1);

            await expect(crowdfunding.connect(donor1).refund(0)).to.changeEtherBalances(
                [crowdfunding, donor1],
                [-donationAmount, donationAmount]
            );
        });

        it("Should fail refund if target met (even if deadline passed)", async function () {
            const { crowdfunding, owner, donor1 } = await loadFixture(deployCrowdfundingFixture);

            const target = ethers.parseEther("1");
            const deadline = (await time.latest()) + 3600;
            await crowdfunding.createCampaign(owner.address, "Title", "Desc", target, deadline, "img");

            const donationAmount = target;
            await crowdfunding.connect(donor1).donateToCampaign(0, { value: donationAmount });

            await time.increaseTo(deadline + 1);

            await expect(crowdfunding.connect(donor1).refund(0)).to.be.revertedWith("Target met, cannot refund.");
        });

        it("Should fail refund if deadline not passed", async function () {
            const { crowdfunding, owner, donor1 } = await loadFixture(deployCrowdfundingFixture);

            const target = ethers.parseEther("1");
            const deadline = (await time.latest()) + 3600;
            await crowdfunding.createCampaign(owner.address, "Title", "Desc", target, deadline, "img");

            await crowdfunding.connect(donor1).donateToCampaign(0, { value: ethers.parseEther("0.1") });

            await expect(crowdfunding.connect(donor1).refund(0)).to.be.revertedWith("Campaign not ended.");
        });
    });
});
