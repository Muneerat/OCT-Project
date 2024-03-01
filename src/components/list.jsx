import React from 'react'

export default function ListItem({text}) {
  return (
    <div className='flex py-1 '
     data-aos="fade-up"
     data-aos-anchor-placement="top-bottom"
     data-aos-duration="1500">
    <div >
    <svg className='' width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
     <path d="M14 0C6.2846 0 0 6.2846 0 14C0 21.7154 6.2846 28 14 28C21.7154 28 28 21.7154 28 14C28 6.2846 21.7154 0 14 0ZM14 2.8C20.2022 2.8 25.2 7.79783 25.2 14C25.2 20.2022 20.2022 25.2 14 25.2C7.79783 25.2 2.8 20.2022 2.8 14C2.8 7.79783 7.79783 2.8 14 2.8ZM14 5.6C9.3604 5.6 5.6 9.3604 5.6 14C5.6 18.6396 9.3604 22.4 14 22.4C18.6396 22.4 22.4 18.6396 22.4 14C22.4 12.9248 22.1898 11.9016 21.823 10.9566L14 18.7797L8.81016 13.5898L10.7898 11.6102L14 14.8203L20.3301 8.49023C18.7901 6.72343 16.5284 5.6 14 5.6Z" fill="#519364"/>
</svg>
    </div>
       
   <p className='px-2'>{text}</p>
    </div>
  )
}
