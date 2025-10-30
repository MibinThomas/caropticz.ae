// src/components/services/services-list/CarAccessoriesList.jsx
"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

function CarAccessoriesList() {
    const galleryRef = useRef([])
    const accessoriesData = [
        {
            "id": 1,
            "title": "Audio System",
            "image": "/assets/images/services/audio-system.jpg",
            "span": "lg:row-span-2 col-span-2",
            "path": "/car-accessories/android-display",
            "category": "Accessories and Upgrades"
        },
        {
            "id": 2,
            "title": "Android Display",
            "image": "/assets/images/services/android-displays.avif",
            "span": "row-span-1",
            "path": "/car-accessories/android-display",
            "category": "Accessories and Upgrades"
        },
        {
            "id": 3,
            "title": "Dash Cam",
            "image": "/assets/images/services/dash-cams.avif",
            "span": "row-span-1",
            "path": "/car-accessories/dash-cam",
            "category": "Accessories and Upgrades"
        },
        {
            "id": 4,
            "title": "Parking Sensors",
            "image": "/assets/images/services/parking-sensors.jpg",
            "span": "col-span-2",
            "path": "/car-accessories/parking-sensors",
            "category": "Accessories and Upgrades"
        },
        {
            "id": 5,
            "title": "Ac Gas Refilling",
            "image": "/assets/images/services/ac-gas.avif",
            "span": "row-span-2",
            "path": "/car-accessories/ac-gas-refilling",
            "category": "Accessories and Upgrades"
        },
        {
            "id": 6,
            "title": "Head Lamps",
            "image": "/assets/images/services/head-lamps.avif",
            "span": "col-span-2",
            "path": "/car-accessories/head-lamps",
            "category": "Accessories and Upgrades"
        },
        {
            "id": 7,
            "title": "Wiper Blades",
            "image": "/assets/images/services/wiper-blades.jpg",
            "span": "row-span-1",
            "path": "/car-accessories/wiper-blades",
            "category": "Accessories and Upgrades"
        },
        {
            "id": 8,
            "title": "Car Upholstery",
            "image": "/assets/images/services/car-upholstery.jpg",
            "span": "col-span-2",
            "path": "/car-accessories/car-upholstery",
            "category": "Accessories and Upgrades"
        },
        {
            "id": 9,
            "title": "Other Car Accessories",
            "image": "/assets/images/services/other-accessories.avif",
            "span": "row-span-1",
            "path": "/car-accessories/other-car-accessories",
            "category": "Accessories and Upgrades"
        }
    ]

    useEffect(()=>{
        

        galleryRef.current.forEach((el, index) => {
            if(el){
                gsap.fromTo(
                    el,
                    {
                        opacity: 0,
                        y: 100,
                    },
                    {
                        opacity:1,
                        y: 0,
                        duration: 0.5,
                        ease: "power2.out",
                        markers: true,
                        scrollTrigger: {
                            trigger: el,
                            start: "top 85%",
                            end: "bottom 25%",
                            toggleActions:"play reverse play reverse",
                        },
                    }
                )
            }
        }
            
        )       
    },[galleryRef])

    return (
        <section className="w-full h-full py-10">
            <div className="container px-4 w-full relative">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 content-between auto-rows-[200px]">
                    {accessoriesData.map((accessories, index) => (
                        <div
                            ref={(el) => (galleryRef.current[index] = el)}
                            key={accessories.id}
                            className={`relative overflow-hidden rounded-2xl bg-gray-100 group ${accessories.span}`}
                        >
                            <Link href="/car-accessories" className="absolute inset-0 z-10" />
                            <Image
                                src={accessories.image}
                                alt={accessories.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
                            />
                            <div className="absolute inset-0 bg-black/50 z-10 transition-all duration-300 group-hover:bg-black/20 rounded-2xl" />
                            <div className="absolute bottom-[-50px] left-0 w-full z-20 text-center px-2 transition-all duration-300 group-hover:bottom-4">
                                <Link href={`${accessories.path}`} className="text-white text-[16px] font-orbitron font-semibold">
                                    {accessories.title}
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default CarAccessoriesList
