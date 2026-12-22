"use client"

import React, { useEffect, useState, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ToastContainer } from "react-toastify";
import { toast } from "react-toastify";
import { useSearchParams } from 'next/navigation';
import "react-toastify/dist/ReactToastify.css";



const GenerateForm = () => {
  const searchParams = useSearchParams();
  
  useEffect(() => {
    const urlHandle = searchParams.get("handle");
  
    if (urlHandle) {
      sethandle(urlHandle);
    }
  }, [searchParams]);

  const [handle, sethandle] = useState("")
  const [links, setlinks] = useState([{ "linkText": "", "link": "" }])
  const [picture, setpicture] = useState("")
  const [bio, setbio] = useState("")

  const handleSubmit = async () => {
    if (!handle || !links || !picture) {
      toast.error("Please fill all the fields");
      return;
    }
    // Proceed with form submission logic here

    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    const raw = JSON.stringify({
      "handle": handle,
      "links": links,
      "picture": picture,
      "bio": bio
    });
    const requestOptions = {
      method: 'POST',
      headers: myHeaders,
      body: raw,
      redirect: 'follow'
    };
    fetch("/api/add", requestOptions)
      .then(response => response.json())
      .then(result => {
        if (result.success) {
          toast.success("LinkNest created successfully");
          sethandle("");
          setlinks([{ linkText: "", link: "" }]);
          setpicture("");
          setbio("");
        }
        else {
          toast.error(result.message)
        }
      })
      ;

  };

  const handleAddLink = () => {
    setlinks(links.concat({ "linkText": "", "link": "" }));
  }

  const setlink = (index, value, field) => {
    setlinks((prevLinks) =>
      prevLinks.map((item, i) =>
        i === index
          ? { ...item, [field]: value }
          : item
      )
    );
  };

  return (
    <div className="min-h-screen w-full bg-[#d5a334] text-[#0f172a]">
      <div className="flex h-screen w-full items-center justify-center">
        <div className="relative flex h-full w-1/2 flex-col items-center justify-center gap-15">

          <Link className='absolute top-10 left-10' href={"/"}>
            <div className="logo flex gap-1.5 items-center text-2xl cursor-pointer  text-black">LinkNest<img src="/logo.png" alt="logo" width="40" /></div>
          </Link>

          <h1 className='text-4xl font-bold '>Create your LinkNest</h1>


          <div className='flex flex-col gap-5 p-2 '>


            <span className='flex flex-col gap-2'>
              <h2 className='text-lg font-semibold'>
                Step 1: Claim your handle
              </h2>
              <input className='border p-2 bg-pink-200 w-1/2 rounded-2xl ml-4' type="text" placeholder='Select the handle' value={handle} onChange={(e) => sethandle(e.target.value)} />
            </span>




            <span className='flex flex-col gap-2 '>
              <h2 className='text-lg font-semibold'>
                Step 2: Add your links
              </h2>
              <span className='flex flex-col gap-2 overflow-y-auto max-h-60 scrollbar-hide'>

                {links && links.map((item, index) => (
                  <span className='flex gap-2' key={index}>
                    <input className='border p-2 bg-pink-200 w-1/2 rounded-2xl ml-4' type="text" placeholder='Enter your link text' value={item.linkText || ""} onChange={(e) => setlink(index, e.target.value, "linkText")} />
                    <input className='border p-2 bg-pink-200 w-1/2 rounded-2xl ' type="text" placeholder='Enter your link' value={item.link || ""} onChange={(e) => setlink(index, e.target.value, "link")} />
                  </span>
                ))}

              </span>

            </span>
            <button className='bg-[#0f172a] self-center text-white px-2 hover:brightness-120 active:bg-[#0a0f1a] cursor-pointer w-25 rounded-2xl' onClick={handleAddLink}>
              Add Link
            </button>






            <span className='flex flex-col gap-2'>
              <h2 className='text-lg font-semibold'>

                Step 3: Add a picture and finalize your LinkNest
              </h2>
              <input className='border p-2 bg-pink-200 rounded-xl ml-4 w-full' type="text" placeholder='Enter your picture URL' value={picture} onChange={(e) => setpicture(e.target.value)} />
              <input className='border p-2 bg-pink-200 rounded-xl ml-4 w-full' type="text" placeholder='Enter your bio' value={bio} onChange={(e) => setbio(e.target.value)} />
            </span>




            <button className='bg-[#0f172a] text-white px-4 hover:brightness-120 active:bg-[#0a0f1a] cursor-pointer py-2 w-1/2 ml-4 rounded-full' onClick={handleSubmit}>
              Create your LinkNest
            </button>




          </div>
        </div>

        <div className='h-screen w-1/2 relative'>
          <Image src="/generate.png" alt="image" layout="fill" objectFit="cover" />
          <ToastContainer position="top-right" autoClose={3000} />

        </div>
      </div>

    </div>
  )
}

export default function GeneratePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <GenerateForm />
    </Suspense>
  );
}
