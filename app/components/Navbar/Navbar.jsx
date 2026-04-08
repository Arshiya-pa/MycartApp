'use client'
import { signOut } from 'next-auth/react'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'

const Navbar = () => {
  const [Dropdown,setDropDown] = useState(false)
  const { userId,Name,Email } = useSelector((state) => state.user)
  return (
    <nav className='flex justify-between items-center p-4'>
      <div className='text-3xl'>MyCart</div>
      <div className='flex gap-6'>
        <a href="">Home</a>
        <a href="">About</a>
        <a href="/all-products">Products</a>
        <a href="">Contact</a>
       </div>

       {userId 
       ?
       <div className='flex gap-5'>
      <a href="/Mycart"><img src="/Shopping-Cart.png" alt="" className='w-7 h-7' /></a>
          <div className='relative w-auto'
            onMouseEnter={ ()=> setDropDown(true)}
            onMouseLeave={ ()=> setDropDown(false)}
          >
          <img src="/User.png" alt=""  className='w-7 h-7'/>
          
          {Dropdown &&
          <div className='absolute left-[-40px] shadow-2xl w-[100px] flex flex-col gap-3 py-6'>
              <button>Account</button>
              <button>Myorders</button>
              <button onClick={ ()=> signOut({callbackUrl:"/signin"})}>LogOut</button>
          </div>
          
          }
       </div>
       </div>
        :
      <div className='flex gap-4'>
       <a href='/signin' className='bg-orange-400 px-3 py-1 
       rounded-xl'>sign in</a>
       <a href='/signup' className='bg-orange-400 px-3 py-1 
       rounded-xl'>sign up</a>
      </div>
      }
    </nav>
  )
 
}

export default Navbar
