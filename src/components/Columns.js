import React from "react";
import ImageSet from "./ImageSet";

const Images = [
    { img: "IMG_001", alt: "IMG_001" },
    { img: "IMG_002", alt: "IMG_002" },
    { img: "IMG_003", alt: "IMG_003" },
    { img: "IMG_004", alt: "IMG_004" },
    { img: "IMG_005", alt: "IMG_005" }
];

const Columns = (props) => {

    if (!props.spin) {
        return (
            <>
                {Images.map((val) => (
                    <div key={val.img} className="slot-item item-list">
                        <ImageSet img={val.img} alt={val.img} />
                    </div>
                ))}
            </>
        );
    } else if (props.spin && props.ring === undefined) {
        return (
            <>
                {Images.map((val) => (
                    <div key={val.alt} className="slot-item item-list-play">
                        <ImageSet img={val.img} alt={val.img} />
                    </div>
                ))}
            </>
        );
    } else {
        const list = [];
        for (let i = 0; i < 5; i++) {
            let temp = (props.ring + i - 1) % 5 + 1;

            list.push(
                <div key={temp} className="slot-item item-list">
                    <ImageSet img={`IMG_00${temp}`} alt={`IMG_00${temp}`} />
                </div>
            )
        }

        return (
            <>
                {list}
            </>
        );
    }
}

export default Columns;