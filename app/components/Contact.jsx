"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, CheckCircle } from "lucide-react";

export default function Contact() {
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
    }, 3000);

    e.target.reset();
  };

  return (
    <section id="contact" className="bg-slate-950 text-white py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            Contact <span className="text-violet-500">Us</span>
          </h2>

          <p className="text-gray-400 mt-3">
            We'd love to hear about your next project.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Contact Info */}
          <div className="space-y-8">

            <div className="flex items-center gap-4">
              <Mail className="text-violet-500" size={30} />
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-gray-400">
                  hello@designagency.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="text-violet-500" size={30} />
              <div>
                <h3 className="font-semibold">Phone</h3>
                <p className="text-gray-400">
                  +91 98765 43210
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-violet-500" size={30} />
              <div>
                <h3 className="font-semibold">Location</h3>
                <p className="text-gray-400">
                  Chennai, Tamil Nadu
                </p>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-lg"
          >

            <input
              type="text"
              placeholder="Your Name"
              required
              className="w-full p-4 rounded-lg bg-slate-800 mb-4 outline-none focus:ring-2 focus:ring-violet-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              required
              className="w-full p-4 rounded-lg bg-slate-800 mb-4 outline-none focus:ring-2 focus:ring-violet-500"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              required
              className="w-full p-4 rounded-lg bg-slate-800 mb-4 outline-none focus:ring-2 focus:ring-violet-500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-violet-600 hover:bg-violet-700 py-4 rounded-lg font-semibold transition duration-300"
            >
              Send Message
            </button>

            {success && (
              <div className="mt-5 flex items-center gap-3 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-green-400">
                <CheckCircle size={22} />
                <span className="font-medium">
                  Message sent successfully!
                </span>
              </div>
            )}

          </form>

        </div>

      </div>
    </section>
  );
}