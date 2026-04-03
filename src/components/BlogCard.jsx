import React from "react";

export const BlogCard = ({title, text}) => {
    return (
        <div className="blog-card">
            <h3>{title}</h3>
            <p>{text}</p>
            <button>Read More</button>
        </div>
    )
}