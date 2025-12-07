"use client";
import Link from "next/link";
import {useState,useLayoutEffect,useRef} from "react";
import {useRouter} from "next/navigation";
import {auth} from "../firebase";
import { GoogleAuthProvider,signInWithRedirect,signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import gsap from 'gsap';
function signin()
{
    const router=useRouter();
    const [email,setemail]=useState("");
    const [password,setpassword]=useState("");
    const container=useRef(null);
    const [loading,setloading]=useState(false);
    useLayoutEffect(()=>{
        const ctx=gsap.context(()=>{
            gsap.from(".signinimage",{
                y:-100,
                duration:1,
                ease:"back.out(2)"
            }),
            gsap.from(".signinform",{
                y:-100,
                duration:1,
                ease:"back.out(2)"
            })
        })
        return ()=>ctx.revert();
    },[router.asPath])

    async function handlegoogleauth()
    {
        console.log("goofle")
        try{
            setloading(true);
            const provider=new GoogleAuthProvider();
            await signInWithPopup(auth,provider);
            router.push("/")
        }
        catch(err)
        {
            console.log(err);
        }
        finally{
            setloading(false);
        }
    }

    async function handlesubmit(e)
    {
        e.preventDefault();

        const cred= await signInWithEmailAndPassword(auth,email,password);

        router.push("/");


    }

    return (
        <div className="flex w-[100vw] h-[100vh] font-mono">
            <div className="signinimage flex justify-center w-[50vw] items-center">

                <img src="/signin.png" className="h-[80vh] rounded-2xl"/>

            </div>
            <div className="signinform flex justify-center w-[50vw] h-[100vh] items-center">
                <div className="w-[70%]  bg-amber-400 [&>*]:w-[full]  rounded-xl p-5">
                    <div className="text-amber-800 text-4xl flex justify-center">
                        <h1>SIGNIN</h1>
                    </div>
                    
                    <form onSubmit={handlesubmit} className="flex flex-col justify-between">
                        <div className="flex flex-col font-bold">
                             <label className="text-2xl">
                                Email
                            </label>
                            <input className="p-4 rounded-2xl border-2 border-amber-500" type="text" onChange={(e)=>{setemail(e.target.value)}} value={email}/>
                        </div>
                        <div className="flex flex-col font-bold">
                             <label className="text-2xl">
                                Password
                            </label>
                            <input className="p-4 rounded-2xl border-2 border-amber-500" type="password" onChange={(e)=>{setpassword(e.target.value)}} value={password} />
                        </div>
                        <div className="mt-4 "> 
                            <button className="p-5 w-full bg-amber-600 rounded-2xl text-xl font-bold hover:bg-amber-600 active:bg-amber-700 cursor-pointer">Signin</button>
                        </div>
                    </form>
                    <div className="w-full border-t-2 border-black mt-4 flex flex-col items-start [&>*]:mt-4">
                        <div className="w-full flex justify-center ">

                            <div onClick={()=>handlegoogleauth()} className="w-[80%] flex  items-center bg-green-500 rounded-xl font-bold hover:bg-green-400 active:bg-green-700 cursor-pointer">
                                <img src="/googlesvg.png"/>
                                <div className="flex justify-center">
                                    <p>Signin with google</p>
                                </div>
                                
                            </div>

                            
                        </div>
                        <div className="w-full flex justify-center ">

                            <div className="w-[80%] flex  items-center bg-blue-500 rounded-xl font-bold hover:bg-blue-400 active:bg-blue-700 cursor-pointer">
                                <img src="/facebooksvg.png"/>
                                <div className="flex justify-center">
                                    <p>Signin with facebook</p>
                                </div>
                                
                            </div>

                            
                        </div>
                    </div>
                     <div className="w-full flex justify-center mt-3">
                        <Link href="/signup"><div className="p-2 flex justify-center text-black bg-white rounded-xl font-bold hover:opacity-50 active:opacity-100 cursor-pointer">
                            <p>Don't have an Account? SignUp</p>
                        </div>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default signin;