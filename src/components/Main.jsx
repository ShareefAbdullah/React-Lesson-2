import React from "react";
import { Gift } from "./Gift";
import Background from "../assets/Background.png"
import { ReverseGift } from "./ReverseGift";
import Background2 from "../assets/Background2.png"

export const Main = (props) => {
    return (
        <div className="Main">
            <Gift
                titleTag={"h1"}
                title="Find a gift for your wife or girlfriend" 
                textTag={"p"}
                text="Struggling to find a gift for your wife or girlfriend? No problem!"
                img={Background}
             />
             <ReverseGift
               titleTag={"h2"}
                title="How we work" 
                textTag={"p"}
                text="We’ve actually already asked hundreds of women what they want, and made a database with the results. All you have to do is take our short survey that only takes seconds, and our proprietary algorithm will match you with a few perfect gift options."
                img={Background2}
             />
        </div>
    )
}