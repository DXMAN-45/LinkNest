"use client";
import Image from "next/image";


import Navbar from "./components/Navbar";
import { useState } from "react";

export default function Home() {
  const [linknesthandle, setlinknesthandle] = useState("")
  const linkway = () => {

     const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");
        const raw = JSON.stringify({
          "handle": linknesthandle
        });
        const requestOptions = {
          method: 'POST',
          headers: myHeaders,
          body: raw,
          redirect: 'follow'
        };
        fetch("/api/handlecheck", requestOptions)
          .then(response => response.json())
          .then(result => {
            if (result.success) {
              window.location.href = `/${linknesthandle}`;
              setlinknesthandle("");
            }
            else {
              let confirmation = window.confirm("Handle does not exist. Do you want to create a new LinkNest?");
              if (confirmation) {
                window.location.href =`/generate?handle=${encodeURIComponent(linknesthandle.trim())}`;
              }
              else {
                setlinknesthandle("");
              }
            }
          })
          ;
    

    


  };
  const gotoGenerate = () => {

    window.location.href = "/generate";
  };
  return (

   <main>
    <Navbar scrollAbsolute={true} />
    <section className="overflow-hidden h-screen bg-blue-700 flex justify-center items-end">
    <div className="h-[80%] w-[40%] mb-5 flex flex-col justify-center gap-5 items-start text-white">


      <h1 className="text-8xl font-bold">A link in bio built for you.</h1>
      <p className="text-xl font-bold text-slate-100">Join 70M+ people using Linktree for their link in bio. One link to help you share everything you create, curate and sell from your Instagram, TikTok, Twitter, YouTube and other social media profiles.</p>



      <span className="flex items-center w-full gap-2.5 mt-10">
      <input onChange={(e)=> setlinknesthandle(e.target.value)} value={linknesthandle} type="text" placeholder="LinkNest/" className="w-1/2 py-6 px-2 text-navy placeholder:italic placeholder:font-bold outline-0 outline-navy border-navy focus:border focus:outline-1 rounded-2xl bg-slate-300" />
      <button onClick={linkway} className="text-yellow-300 w-1/2 py-6 bg-navy text-2xl rounded-full cursor-pointer hover:brightness-120 active:scale-95">Go to your LinkNest</button>
      </span>
    </div>
    <div className="h-[80%] w-[40%] mb-5 relative">
           <video
  src="/section1.webm"
  autoPlay
  muted
  loop
  playsInline
></video>
      
    </div>
    </section>


    <section className="overflow-hidden h-screen bg-blue-600 flex justify-center items-end gap-10">
     
      <div className="h-[80%] w-[40%] mb-5 relative">
      <Image src="/section2.avif" alt="Hero Image" layout="fill"  />
    </div>
    <div className="h-[80%] w-[40%] mb-5 flex flex-col justify-center gap-5 items-start text-navy">
 <h1 className="text-7xl font-bold">Create and customize your Linktree in minutes</h1>
      <p className="text-xl font-bold text-slate-100">Connect all your content across social media, websites, stores and more in one link in bio. Customize every detail or let Linktree automatically enhance it to match your brand and drive more clicks.</p>



      <span className="flex items-center w-full gap-2.5 mt-10">
        <button onClick={gotoGenerate} className="text-yellow-300 w-1/2 py-6 bg-navy text-2xl rounded-full cursor-pointer hover:brightness-120 active:scale-95">Get Started for Free</button>
        </span>
    </div>
    </section>



    <section className="overflow-hidden h-screen bg-blue-500 flex justify-center items-end">
    <div className="h-[80%] w-[40%] mb-5 flex flex-col justify-center gap-5 items-start text-border">
 <h1 className="text-7xl font-bold">Share your Linktree anywhere you like!</h1>
      <p className="text-xl font-bold text-slate-100">Add your unique Linktree URL to all the platforms and places you find your audience. Then use your QR code to drive your offline traffic back to your link in bio.

.</p>



      <span className="flex items-center w-full gap-2.5 mt-10">
        <button onClick={gotoGenerate} className="text-yellow-300 w-1/2 py-6 bg-border text-2xl rounded-full cursor-pointer hover:brightness-120 active:scale-95">Get Started for Free</button>
        </span>
    </div>

      <div className="h-[80%] w-[40%] mb-5 relative">
<Image src="/section3.png" alt="Hero Image" layout="fill" objectFit="cover" />
    </div>

    </section>
   </main>
  );
}
