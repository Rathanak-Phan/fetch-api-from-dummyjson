import React from 'react'
import { BsCartCheck } from "react-icons/bs";

function Header({cart}) {
  return (
    <div className='w-full flex justify-center items-center h-16 border-b-2 border-gray-300'>
        <div className='w-7xl flex justify-between'>
            {/* logo */}
            <div>
                <img src="" alt="" />
                <h2>Shopline</h2>
            </div>

            <nav className='md:block hidden'>
                <ul className='flex gap-10'>
                    <li>Home</li>
                    <li className='text-gray-400'>Thoughtful finds for everyday life</li>
                </ul>
            </nav>

            {/* Cart */}
            <div className='flex items-center gap-2 border-2 border-gray-300 px-2 py-1 rounded-full'>
                <BsCartCheck />
                <p>Cart</p>
                <div className='p-1 bg-red-500 rounded-full w-4 h-4 flex justify-center items-center'>
                    <span className='text-sm text-gray-50'>
                        {cart.length}
                    </span>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Header