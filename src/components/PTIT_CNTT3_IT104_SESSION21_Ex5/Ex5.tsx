import React from 'react'

export default function Exercise05() {
    return (
        <div className='p-[20px] bg-[#d7f2fe] m-[20px] w-[295px] rounded-[10px]'>
            
            <div className="relative bg-sky-200 p-8 w-64 h-40">
                <p className="text-[#296daa] font-medium">Relative parent</p>

                <div className="absolute bottom-0 left-0 bg-[#0ea5e9] text-white w-[120px] h-[40px] rounded-[8px] flex justify-center items-center">
                    Absolute child
                </div>
            </div>
        </div>
    )
}