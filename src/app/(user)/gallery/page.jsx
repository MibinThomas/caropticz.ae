'use client'
import Banner from '@/src/components/contact/Banner'
import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import ViewImageModal from '@/src/components/common/modal/ViewImageModal'
import useImageModal from '@/src/hooks/useImageModal'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const filters = ['All', 'Tinting', 'Car Care', 'Other']

const gallery = [
    { id: 1, category: 'Tinting', image: '/assets/images/services/services1.jpg' },
    { id: 2, category: 'Car Care', image: '/assets/images/services/services2.jpg' },
    { id: 3, category: 'Other', image: '/assets/images/services/services3.jpg' },
    { id: 4, category: 'Tinting', image: '/assets/images/services/services4.jpg' },
    { id: 5, category: 'Car Care', image: '/assets/images/services/services5.jpg' },
    { id: 6, category: 'Other', image: '/assets/images/services/services6.jpg' },
    { id: 7, category: 'Tinting', image: '/assets/images/services/services7.jpg' },
    { id: 8, category: 'Car Care', image: '/assets/images/services/services8.jpg' },
    { id: 9, category: 'Car Care', image: '/assets/images/services/services4.jpg' },
    { id: 10, category: 'Tinting', image: '/assets/images/services/services5.jpg' },
]

function Page() {
    const { isOpen, imageUrl, openModal, closeModal } = useImageModal();
    const [activeFilter, setActiveFilter] = useState('All')
    const galleryRef = useRef([])
    const filteredGallery =
        activeFilter === 'All'
            ? gallery
            : gallery.filter((item) => item.category === activeFilter)

    // Function to determine if an image should be large based on its index
    const isLargeImage = (index) => {
        // Large images at positions: 1st (index 0), 8th (index 7), 11th (index 10), 18th (index 17), etc.
        // Pattern: index 0, 7, 10, 17, 20, 27, ... (0, then every 10 items: 7th and 10th)
        return index === 0 || (index % 10 === 7 || index % 10 === 0);
    }


    // GSAP ScrollTrigger Animation
    useEffect(() => {
        gsap.fromTo(
            '.main-title',
            {
                opacity: 0,
                x: 100
            },
            {
                opacity: 1,
                x: 0,
                duration: 0.5,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.main-title',
                    start: 'top 80%', // Start when top of element is 80% from top
                    end: 'bottom 20%', // End when bottom of element is 20% from top
                    toggleActions: 'play none none none', // Play on enter, reverse on leave
                },
            }

        )
        gsap.fromTo(
            '.desc',
            {
                opacity: 0,
                y: 50
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power2.inOut',
                scrollTrigger: {
                    trigger: '.desc',
                    start: 'top 80%', // Start when top of element is 80% from top
                    end: 'bottom 20%', // End when bottom of element is 20% from top
                    toggleActions: 'play none none none', // Play on enter, reverse on leave
                },
            }

        )
        galleryRef.current.forEach((el, index) => {
            if (el) {
                gsap.fromTo(
                    el,
                    {
                        opacity: 0,
                        y: 50
                    },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.5,
                        ease: 'power2.out', // Smooth easing
                        scrollTrigger: {
                            trigger: el,
                            start: 'top 85%', // Start when top of element is 85% from top
                            end: 'bottom 20%', // End when bottom of element is 20% from top
                            toggleActions: 'play reverse play reverse', // Replay on enter, reverse on leave
                        },
                    }
                )
            }
        })



        // Cleanup ScrollTriggers on unmount or filter change
        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
        }
    }, [filteredGallery])

    return (
        <section className="w-full h-full">
            <Banner title="Gallery"
                src={'/assets/images/banners/banner7.jpg'}
                path={'/gallery'}
            />
            <div className="container lg:py-10">
                <div className="pb-10">
                    <h1 className="main-title text-black font-medium text-[45px] pt-6 mb-4 text-center">
                        Our Gallery
                    </h1>
                    <p className="desc lg:w-2/4 w-full mx-auto text-center text-md">
                        There are many variations of passages of Lorem Ipsum typesetting industry has been the industry's standard dummy text ever since the been when an unknown printer.
                    </p>
                </div>

                {/* FILTER OPTIONS */}
                <div className="filter-options flex gap-4 justify-center mb-6 flex-wrap">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-5 py-2 border rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === filter
                                ? 'bg-black text-white'
                                : 'border-black text-black hover:bg-black hover:text-white'
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* BENTO-STYLE GALLERY GRID */}
                <div className="grid auto-rows-[200px] grid-cols-1  lg:grid-cols-4 gap-4 py-3">
                    {filteredGallery.map((item, index) => (
                        <div
                            ref={(el) => (galleryRef.current[index] = el)}
                            key={item.id}
                            className={`relative overflow-hidden rounded-xl group 
                                ${isLargeImage(index)
                                    ? 'lg:row-span-2 lg:col-span-2'
                                    : 'row-span-1 col-span-1'
                                }`}
                        >
                            <Image

                                className="object-cover  w-full h-full transition-transform duration-300 group-hover:scale-105"
                                src={item.image}
                                onClick={() => openModal(item.image)}
                                alt={`gallery-${item.id}`}
                                title={`gallery-${item.id}`}
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                            />

                        </div>
                    ))}
                </div>
            </div>
            <ViewImageModal isOpen={isOpen} imageUrl={imageUrl} onClose={closeModal} />
        </section>
    )
}

export default Page