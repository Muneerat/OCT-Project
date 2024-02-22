import React from 'react';
import {Image} from "@nextui-org/react";

const Images = ({image}) => {
    return (
        <div className='my-auto'> 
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
