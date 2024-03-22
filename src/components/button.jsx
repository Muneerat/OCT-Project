import React from 'react'
import { Link } from 'react-router-dom'

export default function Button({
    className='',
    text,
    children, to,
    ...props
}) {
  return (
    <a href="https://forms.gle/J2QtYfSp5z9Syr4h7" className='' target="_blank"  >
       <p className={`px-6 py-2 m-2 rounded-md inline-flex cursor-pointer justify-center bg-[#2e99ea] hover:bg-opacity-80 hover:border transition ease-in-out duration-100 text-white  text-xl my-4 hover:-translate-y-1 shadow-lg w-[100%] ${className}`}>
        {text}
        {children}
    </p>
    </a>
   
  )
}
