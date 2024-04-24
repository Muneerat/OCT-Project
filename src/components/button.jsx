import React from 'react'
import { Link } from 'react-router-dom'

export default function Button({
    className='',
    text,
    children, to,
    btn,
    link,
    ...props
}) {
  return (
    <button className={`${btn}`} >
    <a href="https://forms.gle/dker88kKfrXkstco7" className={`${link}`} target="_blank"  >
       <p className={`px-6 py-2 m-2 rounded-md inline-flex cursor-pointer justify-center hover:bg-opacity-80 hover:border transition ease-in-out duration-100 text-white  text-xl my-4 hover:-translate-y-1 shadow-lg w-[100%] ${className}`}>
        {text}
        {children}
    </p>
    </a>
    </button>
   
  )
}
