import React from "react";

export const FooterList = ({first, second, className}) => {
    return (
        <ul className="footer-list">
            <li className={className}>{first}</li>
            <li className={className}>{second}</li>
        </ul>
    )
}