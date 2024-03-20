import React from 'react'
import { Link } from 'react-router-dom'

export default function Button({
    className='',
    text,
    children,
    to,
    ...props
}) {
  return (
    <Link to={to} className=''>
       <button className={`px-6 py-2 m-2 rounded-md inline-flex items-center justify-center bg-[#519364] hover:bg-opacity-40 hover:border transition ease-in-out duration-300 text-white  gap-2 text-xl my-4 hover:-translate-y-1 shadow-lg ${className}`}>
        {text}
        {children}
    </button>
    </Link>
   
  )
}
