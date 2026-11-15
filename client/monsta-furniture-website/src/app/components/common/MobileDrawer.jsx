"use client";

import { useState } from "react";

import Link from "next/link";

import {

FaTimes,
FaChevronDown,
FaChevronUp

} from "react-icons/fa";

export default function MobileDrawer({

open,
setOpen

}){

const [living,setLiving]=useState(false);

const [sofa,setSofa]=useState(false);

const [pages,setPages]=useState(false);

return(

<>

{/* Overlay */}

<div

onClick={()=>setOpen(false)}

className={`

fixed

inset-0

bg-black/40

transition-all

duration-300

z-[999]

${

open

?

"opacity-100 visible"

:

"opacity-0 invisible"

}

`}

/>

{/* Drawer */}

<div

className={`

fixed

left-0

top-0

h-screen

w-[320px]

bg-white

z-[1000]

transition-all

duration-300

overflow-y-auto

${

open

?

"translate-x-0"

:

"-translate-x-full"

}

`}

>

{/* Header */}

<div className="flex justify-between items-center p-5 border-b">

<h2 className="font-bold text-lg">

MENU

</h2>

<button

onClick={()=>setOpen(false)}

>

<FaTimes/>

</button>

</div>

{/* Menu */}

<ul>

<li>

<Link

href="/"

className="block px-5 py-4 border-b"

>

HOME

</Link>

</li>

{/* Living */}

<li>

<button

onClick={()=>setLiving(!living)}

className="flex justify-between w-full px-5 py-4 border-b"

>

Living

{

living

?

<FaChevronUp/>

:

<FaChevronDown/>

}

</button>

{

living && (

<ul className="bg-gray-50">

<li><Link href="#" className="block px-10 py-3">Side And End Tables</Link></li>

<li><Link href="#" className="block px-10 py-3">Coffee Tables</Link></li>

<li><Link href="#" className="block px-10 py-3">Dining Tables</Link></li>

<li><Link href="#" className="block px-10 py-3">Bookshelves</Link></li>

<li><Link href="#" className="block px-10 py-3">TV Units</Link></li>

</ul>

)

}

</li>

{/* Sofa */}

<li>

<button

onClick={()=>setSofa(!sofa)}

className="flex justify-between w-full px-5 py-4 border-b"

>

Sofa

{

sofa

?

<FaChevronUp/>

:

<FaChevronDown/>

}

</button>

{

sofa && (

<ul className="bg-gray-50">

<li><Link href="#" className="block px-10 py-3">Sofa Cover</Link></li>

<li><Link href="#" className="block px-10 py-3">L Shape Sofa</Link></li>

<li><Link href="#" className="block px-10 py-3">Wooden Sofa</Link></li>

</ul>

)

}

</li>

{/* Pages */}

<li>

<button

onClick={()=>setPages(!pages)}

className="flex justify-between w-full px-5 py-4 border-b"

>

Pages

{

pages

?

<FaChevronUp/>

:

<FaChevronDown/>

}

</button>

{

pages && (

<ul className="bg-gray-50">

<li><Link href="/about-us" className="block px-10 py-3">About Us</Link></li>

<li><Link href="#" className="block px-10 py-3">Cart</Link></li>

<li><Link href="#" className="block px-10 py-3">Checkout</Link></li>

</ul>

)

}

</li>

<li>

<Link

href="/contact-us"

className="block px-5 py-4"

>

Contact Us

</Link>

</li>

</ul>

</div>

</>

)

}