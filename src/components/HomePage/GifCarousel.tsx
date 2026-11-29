import React from "react";
import nostalgiaGif from "./Images/90SNostalgiaGIF.gif";

export default function GifCarousel (){
    const images = [{
        type: "gif",
        src: "../Images/90SNostalgiaGIF.gif",
        title: "Tamagochi"
    }
    ];
return(
    <div>
    <img src={nostalgiaGif}
        alt={images[0].title} 
        className="w-full rounded-full shadow-2xl translate-x-200 translate-y-50 scale-x-50 scale-y-50"
        />
    <button className="left-0 bg-amber-200 scale-50">

    </button>
    <button>
        
    </button>
    
</div>
);

}