import React from "react";
import { FooterList } from "./FooterLIst";
import Logo2 from "../assets/Logo2.svg"
import Facebook from "../assets/facebook.svg"
import Twitter from "../assets/twitter.svg"
import Instagram from "../assets/instagram.svg"
import Youtube from "../assets/youtube.svg"
import Pinterest from "../assets/Vector.svg"

export const Footer = () => {
    const logos = [Facebook, Twitter, Instagram, Youtube, Pinterest];
    return (
        <footer className="footer">
            <div className="footer-top">
               <FooterList
                    first="Home"
                    second="About"
                    className="bold"
               />
               <img src={Logo2} alt="" /> 
               <FooterList
                    first="Service"
                    second="Blog"
                    className="bold"
               />
            </div>
            <hr />
            <div className="footer-bottom">
                {
                    logos.map(el => (<img src={el} alt=""/>))
                }
            </div>
            <div className="info">
                <FooterList
                    first="© 2010 — 2020"
                    second="Privacy — Terms"
               />
            </div>
        </footer>
    )
}