import React from 'react';
import {Image} from "@nextui-org/react";

const Images = ({image}) => {
    return (
        <div className='my-auto p-4'
         data-aos="fade-up"
     data-aos-anchor-placement="top-bottom"
     data-aos-duration="1500"> 
             <Image
                 isZoomed
                 className="w-full " 
                 alt="NextUI Fruit Image with Zoom"
                 src={image}
                 />
        </div>
    );
}

export default Images;
