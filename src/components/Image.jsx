import React from 'react';
import {Image} from "@nextui-org/react";

const Images = ({image,
                className,
}) => {
    return (
        <div className='my-auto p-'
         data-aos="fade-up"
         data-aos-anchor-placement="top-bottom"
        data-aos-duration="1500"> 
     <Image src={image} alt='Logo' className={`w-full ${className}`} />
             {/* <Image
                 isZoomed
                 className="w-11/12 " 
                 alt="NextUI Fruit Image with Zoom"
                 src={image}
                 /> */}
        </div>
    );
}

export default Images;
