import React from "react";
import { Logo } from "./Logo";
import { Button } from "./Button";

export const Header = (props) => {
    const text = ["Home", "About US", "Services", "Blogs"];
    return (
        <div className="Header">
            <Logo />
            <ul className="Menu">
                {
                    text.map(el => (
                        <li>
                            {el}
                        </li>
                ))
                }
            </ul>
            <Button text="GIFT FINDER" className="Header_button"/>
        </div>
    );
}