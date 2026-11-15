"use client";

import { useState } from "react";
import { FaBars } from "react-icons/fa";

import MobileDrawer from "./MobileDrawer";

export default function MobileMenu() {

    const [open,setOpen]=useState(false);

    return(
        <>

            <button
                onClick={()=>setOpen(true)}
                className="lg:hidden text-2xl"
            >
                <FaBars/>
            </button>

            <MobileDrawer
                open={open}
                setOpen={setOpen}
            />

        </>
    )

}