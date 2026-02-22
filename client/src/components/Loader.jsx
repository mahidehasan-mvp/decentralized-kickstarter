import React from 'react'

const Loader = () => {
    return (
        <div className="fixed inset-0 z-10 h-screen bg-[rgba(0,0,0,0.7)] flex items-center justify-center flex-col">
            <div className="w-[100px] h-[100px] object-contain mb-4">
                {/* Simple CSS Spinner */}
                <div className="animate-spin rounded-full h-20 w-20 border-b-2 border-[#1dc071]"></div>
            </div>
            <p className="mt-[20px] font-epilogue font-bold text-[20px] text-white text-center">Transaction in progress <br /> Please wait...</p>
        </div>
    )
}

export default Loader
