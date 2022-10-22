import React from "react";

const ImageSet = (props) => {
    return (
        <img src={`images/${props.img}.png`} alt={props.alt} />
    );
}

export default ImageSet;