import React from "react";
import { Button } from "./Button";

export const SectionTwo = () => {
    return (
        <section className="orange-section">
            <div className="orange-text">
                <div>
                    <h2>Ready to get started?</h2>
                    <h2>Sign up or contact us</h2>
                </div>
            </div>
            <div className="orange-button">
                <Button text="FIND GIFT NOW" className="left-orange-button"/>
                <Button text="HOW IT WORKS" className="right-orange-button"/>
            </div>
        </section>
    )
}