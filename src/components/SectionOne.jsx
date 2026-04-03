import React from "react";
import { Card } from "./Card";
import Birthday from "../assets/Birthday.png"
import Anniversary from "../assets/Anniversary.png"
import Valentine from "../assets/Valentine.png"
import Christmas from "../assets/Christmas.png"

export const SectionOne = () => {
    return (
        <section className="option-section">
            <div className="section-title">
                <h2>Gifts for all Occasions</h2>
                <p>“Try our web app to find the best gifts for all occasions”</p>
            </div>
            <div className="options">
                <Card
                    img = {Birthday}
                    title = "Birthday"
                />
                <Card
                    img = {Anniversary}
                    title = "Anniversary"
                />
                <Card
                    img = {Valentine}
                    title = "Valentine's Day"
                />
                <Card
                    img = {Christmas}
                    title = "Christmas"
                />
                </div>
        </section>
    )
}