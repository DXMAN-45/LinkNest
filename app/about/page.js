import React from 'react'
import Link from 'next/link'
import Navbar from '../components/Navbar'
const about = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 mt-[12vh]">
      <Navbar scrollAbsolute={true} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-5xl font-bold text-white mb-8 text-center">About Us</h1>
        <section className="space-y-12">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-8 border border-slate-700">
            <p className="text-xl text-slate-300 leading-relaxed">Welcome to LinkNest, your ultimate link management solution.</p>
          </div>
          
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-8 border border-slate-700">
            <h2 className="text-3xl font-semibold text-white mb-4">Our Mission</h2>
            <p className="text-lg text-slate-300 leading-relaxed">We aim to provide a simple, elegant way to organize and share all your important links in one place.</p>
          </div>
          
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-8 border border-slate-700">
            <h2 className="text-3xl font-semibold text-white mb-6">Why Choose Us?</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <li className="flex items-start space-x-3">
                <span className="text-cyan-400 font-bold mt-1">✓</span>
                <span className="text-slate-300">Easy to use interface</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-cyan-400 font-bold mt-1">✓</span>
                <span className="text-slate-300">Organize links by categories</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-cyan-400 font-bold mt-1">✓</span>
                <span className="text-slate-300">Share your profile with others</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-cyan-400 font-bold mt-1">✓</span>
                <span className="text-slate-300">Track link analytics</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-linear-to-r from-cyan-600 to-blue-600 rounded-lg p-8 text-center">
            <Link href={"/"}>
            <h2 className="text-3xl font-semibold text-white mb-4">Get Started</h2>
            </Link>
            <p className="text-lg text-slate-100 leading-relaxed">Create your LinkNest profile today and start managing your links efficiently.</p>
          </div>
        </section>
      </div>
    </div>
  )
}

export default about