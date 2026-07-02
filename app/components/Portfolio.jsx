"use client";

import { ExternalLink } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export default function Portfolio() {
  const projects = [
    {
      title: "E-Commerce Website",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
    },
    {
      title: "Business Landing Page",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
    },
    {
      title: "Mobile App UI",
      image:
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800",
    },
    {
      title: "Portfolio Website",
      image:
        "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800",
    },
    {
      title: "Dashboard Design",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
    },
    {
      title: "Brand Identity",
      image:
        "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=800",
    },
  ];

  return (
    <section
      id="portfolio"
      className="bg-[#0F172A] py-24 px-6 text-white"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Our <span className="text-[#8B5CF6]">Portfolio</span>
          </h2>

          <p className="text-[#94A3B8] mt-4">
            Some of our recent creative works.
          </p>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          loop={true}
          centeredSlides={true}
          spaceBetween={30}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
        >
          {projects.map((project, index) => (
            <SwiperSlide key={index}>
              <div className="group bg-[#1E293B] rounded-3xl overflow-hidden border border-[#334155] hover:border-[#6366F1] transition-all duration-500">

                <div className="relative overflow-hidden">

                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-72 w-full object-cover group-hover:scale-110 duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

                  <button className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 duration-300">
                    <ExternalLink size={18} />
                  </button>

                </div>

                <div className="p-6">

                  <h3 className="text-2xl font-bold">
                    {project.title}
                  </h3>

                  <p className="text-[#94A3B8] mt-3">
                    Modern, responsive and professional design.
                  </p>

                  <button className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:scale-105 duration-300">
                    View Project
                  </button>

                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}