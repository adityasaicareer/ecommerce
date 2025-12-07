"use client";
import {useState,useLayoutEffect,useRef} from "react";
import Image from "next/image";
import gsap from "gsap";
import Link from "next/link";
function Navigation()
{
    const [Username,setUsername]=useState("user");
    const [Pmenu,setPmenu]=useState(false);
    const menuref=useRef(null);
    return (
        <div className="p-4 flex justify-between">
            <div className="[&>div>svg]:text-amber-700 flex justify-center items-center">
                <div>
                <svg data-slot="icon" width="32"  fill="none" stroke-width="1.5" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"></path>
</svg></div>
                
                <h1 className="text-3xl font-bold text-amber-500">Shop Book Online</h1>
            </div>
            <div onClick={()=>setPmenu(!Pmenu)} className=" cursor-pointer flex justify-center items-center relative">
                <div className="[&>svg]:text-amber-800">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-8">
  <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
</svg>

                </div>
                <p className="text-2xl">{Username.charAt(0).toUpperCase()+Username.slice(1)}</p>
                <div>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
</svg>

                </div>
                {Pmenu &&  <div className="cursor-pointer w-[300px] p-4 shadow-xl shadow-amber-300 absolute top-full right-0 rounded-xl font-bold text-amber-600 [&>*]:hover:bg-amber-500 [&>*]:rounded-xl [&>*]:p-3 [&>*]:active:bg-amber-700">
                    <p>Profile</p>
                    <div><Link href="/orders" className="bg-amber-500"><p>Your orders</p></Link></div>
                     <p>Signout</p>
                   
                    
                </div>}
               
            </div>
        </div>
    )
}
export default Navigation;