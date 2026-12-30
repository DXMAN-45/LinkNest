import React from 'react';
import Navbar from '../components/Navbar';
const contact = () => {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100 mt-[15vh]">
      <Navbar scrollAbsolute={true} />
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Contact Us
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Let&apos;s build something amazing.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            Have a project in mind or want to connect? Send us a message and we&apos;ll get back to you soon.
          </p>
        </div>

        <div className="grid gap-8 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur-sm lg:grid-cols-[1.1fr_1.4fr] lg:p-10">
          <div className="rounded-2xl bg-linear-to-br from-cyan-500 to-blue-600 p-8 text-white">
            <h2 className="text-2xl font-semibold">Get in touch</h2>
            <p className="mt-4 text-cyan-50/90">
              We&apos;re here to help with partnerships, product ideas, and collaborations.
            </p>

            <div className="mt-8 space-y-6 text-sm">
              <div>
                <p className="text-cyan-100/80">Email</p>
                <a href="mailto:damanstudyonly@gmail.com" className="mt-1 block font-medium hover:text-cyan-100">
                  damanstudyonly@gmail.com
                </a>
              </div>
              <div>
                <p className="text-cyan-100/80">Phone</p>
                <a href="tel:+918699675443" className="mt-1 block font-medium hover:text-cyan-100">
                  +91 86996-75443
                </a>
              </div>
              <div>
                <p className="text-cyan-100/80">Location</p>
                <p className="mt-1 font-medium">Tanda,PU</p>
              </div>
            </div>
          </div>

          <form className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="firstName" className="mb-2 block text-sm font-medium text-slate-200">
                  First name
                </label>
                <input
                  id="firstName"
                  type="text"
                  placeholder="John"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="mb-2 block text-sm font-medium text-slate-200">
                  Last name
                </label>
                <input
                  id="lastName"
                  type="text"
                  placeholder="Doe"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-200">
                Email address
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="subject" className="mb-2 block text-sm font-medium text-slate-200">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                placeholder="How can we help?"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-200">
                Message
              </label>
              <textarea
                id="message"
                rows="5"
                placeholder="Tell us about your project..."
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-900"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </main>
  );
};

export default contact;