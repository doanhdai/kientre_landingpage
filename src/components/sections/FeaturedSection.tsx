"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const FEATURED_ITEMS = [
    {
        id: 1,
        title: "PHÂN TÍCH TỶ LỆ CHỌI TRẦN ĐẠI NGHĨA",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        image: "/bg_news1.png",
        bgGradient: "bg-linear-to-br from-[#805AD5] via-[#3B82F6] to-[#06B6D4]",
        accent: "text-[#C3F53C]",
        badge: "TIÊU ĐIỂM",
        type: "news"
    },
    {
        id: 2,
        title: "TEXT",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        image: "/bg_new2.png",
        bgGradient: "bg-linear-to-br from-[#FF6B6B] via-[#EE5253] to-[#FF9F43]",
        accent: "text-white",
        badge: "SỰ KIỆN",
        type: "event"
    }
];

export default function FeaturedSection() {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % FEATURED_ITEMS.length);
        }, 5000); // 3 seconds

        return () => clearInterval(interval);
    }, []);

    const nextSlide = () => {
        setActiveIndex((prev) => (prev + 1) % FEATURED_ITEMS.length);
    };

    const currentItem = FEATURED_ITEMS[activeIndex];

    return (
        <section className="pb-20 -mt-15 mb-[-50px] relative z-20">
            <div className="container mx-auto px-4">
                <div className="relative w-full aspect-[1278/790] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/5 group">

                    {/* Background Image */}
                    <div className="absolute inset-0">
                        <Image
                            src={currentItem.image}
                            alt={currentItem.title}
                            fill
                            className="object-cover transition-opacity duration-700"
                            priority
                        />
                        {/* Overlay Gradient: Left to Right darkened */}
                        <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-transparent"></div>
                        {/* Bottom fade for text readability */}
                        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/90 to-transparent"></div>
                    </div>


                    {/* Arrow Button */}
                    <button
                        onClick={nextSlide}
                        className="absolute top-8 right-8 z-30 bg-[#3B82F6] hover:bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-105 shadow-lg cursor-pointer border-none"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="7" y1="17" x2="17" y2="7"></line>
                            <polyline points="7 7 17 7 17 17"></polyline>
                        </svg>
                    </button>

                    {/* Content Overlay */}
                    <div
                        key={currentItem.id}
                        className="absolute bottom-0 left-0 p-8 md:p-12 w-full md:w-2/3 flex flex-col justify-end h-full relative z-20"
                    >
                        <h2 className={`text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight uppercase animate-fadeIn tracking-tight`}>
                            {currentItem.id === 1 ? (
                                <>Phân tích tỷ lệ chọi <br /> Trần Đại Nghĩa</>
                            ) : (
                                currentItem.title
                            )}
                        </h2>
                        <p className="text-white/80 text-sm md:text-base line-clamp-3 mb-12 max-w-xl animate-fadeIn delay-100 font-light">
                            {currentItem.description}
                        </p>

                        {/* Progress Bar */}
                        <div className="flex flex-col gap-2">
                            {/* Numbers above the bar */}
                            <div className="flex justify-between text-white/50 text-xs font-medium w-48">
                                <span className={activeIndex === 0 ? "text-white text-sm font-bold" : "text-sm font-medium"}>
                                    01
                                </span>
                                <span className={activeIndex === 1 ? "text-white text-sm font-medium" : "text-sm font-medium"}>
                                    02
                                </span>
                            </div>
                            {/* Progress bar */}
                            <div className="w-48 h-[8px] bg-white/20 rounded-full overflow-hidden relative">
                                <div
                                    className="h-full bg-white/60 absolute left-0 top-0 transition-all duration-300 ease-out"
                                    style={{
                                        width: "50%",
                                        transform: `translateX(${activeIndex * 100}%)`
                                    }}
                                ></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
