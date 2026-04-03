import React from "react";
import Couple from "../assets/Couple.png"
import { BlogCard } from "./BlogCard";

export const SectionThree = () => {
    return (
        <section className="blog-section">
            <div className="section-title">
                <h2>Our Best Blogs Ever</h2>
                <p>“Try our blog to find the best tips and tricks to select your gift”</p>
            </div>
            <div className="blog-board">
                <img src={Couple} alt="" />
                <div className="blog-centered">
                    <h6>Mr. John Doe</h6>
                    <h2>The best way to wish your wife</h2>
                    <button>Read More</button>
                </div>
            </div>
            <div className="blog-options">
                <BlogCard
                    title = "Database to find the gifts for your girlfriend"
                    text = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore..."
                />
                <BlogCard
                    title = "How Artificial Intelligence read your mind to find the best gift"
                    text = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore..."
                />
            </div>

        </section>
    )
}