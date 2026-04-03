import React from "react";
import { Button } from "./Button";

export const Gift = ({titleTag, title, textTag, text, img}) => {
    const TitleTag = titleTag || "h1" || "h2" || "h3";
    const TextTag = textTag || "p";
    const image = img || "img";
    return (
        <div className="blocks_wrapper">
            <div className="left_block_txt">
                <div className="centered">
                    <TitleTag>
                        {title}
                    </TitleTag>
                    <TextTag>
                        {text}
                    </TextTag>
                    <Button text="FIND GIFT NOW" className="Gift_Button"/>
                </div>
            </div>
            <div className="right_block_img">
                <img src={image} alt="" />
            </div>
        </div>
    )
}