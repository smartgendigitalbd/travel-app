"use client"


import { useEffect, useState, useRef } from "react";
import "./Header.css";
import TopBar from "./TopBar";




export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isloaded, setLoaded] = useState(false);
    const menuRef = useRef<HTMLDivElement | null>(null)


    useEffect(()=> {
        setLoaded(true)
    }, []);
    // Close menu when clicking outside
    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (
                menuRef.current &&
                !menuRef.current.contains(e.target as Node)
            ) {
                setMenuOpen(false);
            }
        }

        if (menuOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        } else {
            document.removeEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [menuOpen]);


if (!isloaded) return null;
    return(
        <header className="flex">
            <TopBar/>
            <section className="nav-container flex">
                <div className="logo-container flex">
                    <img src="/vercel.svg" alt="logo" width={100}/>
                    <h1>SD Tours & Travel</h1>
                </div>
                <div ref={menuRef} className={`menus flex ${menuOpen? "open": ""}`}>
                    <a href="/">Home</a>
                    <a href="/about">About us</a>
                    <a href="/umrah-packages">Umrah Packages</a>
                    <a href="/hajj-packages">Hajj Packages</a>
                    <a href="/tours-packages">Tour Packages</a>
                    <a href="/visa-services">Visa Services</a>
                    <a href="/contact-us">Contact</a>
                </div>
                <div className="bars" onClick={() => setMenuOpen(!menuOpen)}>
                    <i className="fa-solid fa-bars"></i>
                </div>
            </section>
        </header>
    )
}