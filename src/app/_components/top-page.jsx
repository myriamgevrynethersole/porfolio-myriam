'use client';
import style from "./top-page.css"
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import projetData from "../_data/projets.json"
import gsap from 'gsap';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ViewTransition } from "react";



const TopPage = () => {
    const scopeRef = useRef();

    gsap.registerPlugin(useGSAP, useRef);
    useGSAP(() => {
        gsap.set(".Menu", {
            display: "block",
            xPercent: 100
        })

    })

    const OpenMenu = (event) => {

        gsap.to(".Menu", {
            xPercent: 0
        })


    }

    const CloseMenu = (event) => {
        gsap.to(".Menu", {
            xPercent: 100
        })

    }

    return (
        <div className="PageTop" ref={scopeRef} >
            <Link href={"/page-principale"}><div className="Logo"></div></Link>
            <Menu className="IconeMenu" onClick={OpenMenu} />
            <div className="Menu">
                <div className="TopMenu"><X className="IconeX" onClick={CloseMenu} /></div>
                <div className="Nav">{projetData.map((p) => <Link onClick={CloseMenu} className="Link" href={`/${p.id}`} key={p.id}> <p>{p.nom}</p></Link>)}</div>
            </div>
        </div>
    );
};

export default TopPage;