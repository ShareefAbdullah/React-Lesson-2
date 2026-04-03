import React from "react";

export const Card = ({img, title}) => {
 return (
    <div className="option">
        <img src={img} alt="" />
        <h3>{title}</h3>
        <button>See More {">"}</button>
    </div>
 )
}