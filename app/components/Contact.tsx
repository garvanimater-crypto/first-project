"use client";

import { FormEvent } from "react";

export default function Contact() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Message sent successfully! (This is a demo)");
  };

  return (
    <section
      id="contact"
      className="bg-black px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-10 text-center text-4xl font-bold">
          Get In Touch
        </h2>

        <div className="rounded-3xl border border-neutral-800 bg-neutral-900/40 p-10 shadow-xl">
          <p className="mb-8 text-center text-lg text-neutral-300">
            Have a question or want to work together? Drop a message below!
          </p>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-neutral-300">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="mt-2 w-full rounded-xl border border-neutral-800 bg-black px-4 py-3 text-white placeholder-neutral-500 focus:border-white focus:outline-none focus:ring-1 focus:ring-white"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-neutral-300">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="mt-2 w-full rounded-xl border border-neutral-800 bg-black px-4 py-3 text-white placeholder-neutral-500 focus:border-white focus:outline-none focus:ring-1 focus:ring-white"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-neutral-300">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="mt-2 w-full rounded-xl border border-neutral-800 bg-black px-4 py-3 text-white placeholder-neutral-500 focus:border-white focus:outline-none focus:ring-1 focus:ring-white"
                placeholder="Your message..."
              ></textarea>
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="w-full rounded-xl bg-white px-8 py-4 font-semibold text-black transition hover:bg-neutral-200 sm:w-auto"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
