"use client";
import { Monitor, PenTool, Palette, Megaphone } from "lucide-react";


import { motion } from "framer-motion";

<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
></motion.div>
export default function Services() {
  const services = [
    {
      icon: <Monitor size={40} className="text-violet-400" />,
      title: "Web Development",
      desc: "Responsive and high-performance websites using modern technologies.",
    },
    {
      icon: <PenTool size={40} className="text-cyan-400" />,
      title: "UI / UX Design",
      desc: "Clean, modern and user-friendly interface designs for your business.",
    },
    {
      icon: <Palette size={40} className="text-pink-400" />,
      title: "Brand Identity",
      desc: "Creative branding solutions that make your business stand out.",
    },
    {
      icon: <Megaphone size={40} className="text-yellow-400" />,
      title: "Digital Marketing",
      desc: "Grow your business with effective digital marketing strategies.",
    },
  ];

  return (
    <section
      id="services"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">
            Our <span className="text-violet-500">Services</span>
          </h2>

          <p className="text-gray-400 mt-4">
            We provide complete digital solutions for your business.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:-translate-y-2 hover:border-violet-500 hover:shadow-xl hover:shadow-violet-500/20 transition duration-300"
            >
              <div>{service.icon}</div>

              <h3 className="text-xl font-semibold mt-6">
                {service.title}
              </h3>

              <p className="text-gray-400 mt-4 leading-7">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}