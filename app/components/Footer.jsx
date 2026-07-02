import { Mail, Phone, MapPin } from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white border-t border-violet-600">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Company */}
          <div>
            <h2 className="text-3xl font-bold">
              Design<span className="text-violet-500">Agency</span>
            </h2>

            <p className="text-gray-400 mt-4 leading-7">
              We craft beautiful websites, engaging user experiences, and
              powerful digital solutions that help businesses grow.
            </p>
          </div>

        
          <div>
            <h3 className="text-xl font-semibold mb-5">Quick Links</h3>

            <ul className="space-y-3 text-gray-400">
              <li><a href="#home" className="hover:text-violet-400 transition">Home</a></li>
              <li><a href="#services" className="hover:text-violet-400 transition">Services</a></li>
              <li><a href="#portfolio" className="hover:text-violet-400 transition">Portfolio</a></li>
              <li><a href="#contact" className="hover:text-violet-400 transition">Contact</a></li>
            </ul>
          </div>

        
          <div>
            <h3 className="text-xl font-semibold mb-5">Contact</h3>

            <div className="space-y-4 text-gray-400">

              <div className="flex items-center gap-3">
                <Mail className="text-violet-500" size={20} />
                hello@designagency.com
              </div>

              <div className="flex items-center gap-3">
                <Phone className="text-violet-500" size={20} />
                +91 98765 43210
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="text-violet-500" size={20} />
                Chennai, India
              </div>

            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xl font-semibold mb-5">
              Follow Us
            </h3>

            <div className="flex gap-4">

              <a
                href="#"
                className="bg-slate-800 p-3 rounded-full hover:bg-violet-600 transition hover:scale-110"
              >
                <FaFacebook size={20} />
              </a>

              <a
                href="#"
                className="bg-slate-800 p-3 rounded-full hover:bg-pink-600 transition hover:scale-110"
              >
                <FaInstagram size={20} />
              </a>

              <a
                href="#"
                className="bg-slate-800 p-3 rounded-full hover:bg-sky-500 transition hover:scale-110"
              >
                <FaTwitter size={20} />
              </a>

              <a
                href="#"
                className="bg-slate-800 p-3 rounded-full hover:bg-blue-700 transition hover:scale-110"
              >
                <FaLinkedin size={20} />
              </a>

            </div>

            <button className="mt-8 bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 rounded-xl hover:scale-105 transition">
              Let's Talk
            </button>

          </div>

        </div>

        <hr className="border-slate-800 my-10" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">

          <p>
            © 2025 DesignAgency. All Rights Reserved.
          </p>

          <div className="flex gap-6">
            <a href="#" className="hover:text-violet-400">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-violet-400">
              Terms & Conditions
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}