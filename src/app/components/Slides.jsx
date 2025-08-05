"use client";
import React, { useEffect, useState } from "react";

function Slides({images}) {
  const [curIndex, setCurrIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrIndex((pre) => {
        if (pre >= images.length-1) {
          return 0;
        } else {
          return pre + 1;
        }
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="md:w-1/2 flex justify-end  h-[300px] relative rounded">
      {
        images.map((item,index)=>{
          return <div className={`absolute top-0 h-full transition-all duration-500 w-full `}key={index}>
            <img src={item.image} alt={index} className={`w-full h-full transition-all duration-500 rounded ${curIndex==index ? "scale-100 opacity-100":"scale-0 opacity-0"}`} />
          </div>
        })
      }

    </div>
  );
}

export default Slides;
