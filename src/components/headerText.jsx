import React from 'react';

const HeaderText = ({text}) => {
    return (
        <div>
              <h1 
              className='font-extrabold md:text-4xl text-4xl py-4 text-[#070D22]'
              data-aos="fade-up-right" 
              >
                    {text}
                   </h1>
        </div>
    );
}

export default HeaderText;
