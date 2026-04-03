import React from "react";
import { Button } from "./Button";

export const ReverseGift = ({titleTag, title, textTag, text, img}) => {
    const TitleTag = titleTag || "h1" || "h2" || "h3";
        const TextTag = textTag || "p";
        const image = img || "img";
        return (
            <div className="blocks_wrapper">
                <div className="left_block_img">
                    <img src={image} alt="" />
                </div>
                <div className="right_block_txt">
                    <div className="centered">
                        <TitleTag>
                            {title}
                        </TitleTag>
                        <TextTag>
                            {text}
                        </TextTag>
                        <Button text="LEARN MORE" className="ReverseGift_Button"/>
                    </div>
                </div>
            </div>
        )

}