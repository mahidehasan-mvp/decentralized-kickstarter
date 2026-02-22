import React from 'react';
import { Link } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const Navbar = () => {
    return (
        <div className="flex md:flex-row flex-col-reverse justify-between mb-[35px] gap-6">
            <div className="lg:flex-1 flex flex-row max-w-[458px] py-2 pl-4 pr-2 h-[52px] bg-[#1c1c24] rounded-[100px]">
                <Link to="/" className="flex items-center justify-center gap-2">
                    <p className="font-epilogue font-bold text-[24px] text-white cursor-pointer">CRYPTOSTARTER</p>
                </Link>
            </div>

            <div className="sm:flex hidden flex-row justify-end gap-4">
                <ConnectButton />

                <Link to="/create-campaign">
                    <div className="w-[52px] h-[52px] rounded-[10px] bg-[#2c2f32] flex justify-center items-center cursor-pointer">
                        <img src="https://cdn-icons-png.flaticon.com/512/992/992651.png" alt="add" className="w-[60%] h-[60%] object-contain" />
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default Navbar;
