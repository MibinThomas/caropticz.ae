'use client'
import Banner from '@/src/components/contact/Banner'
import Image from 'next/image'
import React, { useState } from 'react'

const filters = ['All', 'Brakes', 'Suspension', 'Wheels', 'Steering']

const projects = [
  {
    id: 1,
    title: 'Brake Upgrade',
    category: 'Brakes',
    image: '/assets/pic1.jpg',
  },
  {
    id: 2,
    title: 'Suspension Setup',
    category: 'Suspension',
    image: '/assets/pic2.jpg',
  },
  {
    id: 3,
    title: 'Wheel Alignment',
    category: 'Wheels',
    image: '/assets/pic3.jpg',
  },
  {
    id: 4,
    title: 'Steering Fix',
    category: 'Steering',
    image: '/assets/pic4.jpg',
  },
  {
    id: 5,
    title: 'Advanced Brakes',
    category: 'Brakes',
    image: '/assets/pic5.jpg',
  },
]

function Page() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((item) => item.category === activeFilter)

  return (
    <section className="w-full min-h-screen">
      <Banner title={"Our Projects"} 
            src={'/assets/images/banners/banner6.webp'}
            path={'/our-projects'}
/>
      <div className="container  lg:py-10">
        <div className="main-title pb-10">
          <h1 className="text-black font-medium text-[45px] pt-6 mb-4 text-center">
            Our Projects
          </h1>
          <p className="lg:w-2/4 w-full mx-auto text-center text-md  ">
            There are many variations of passages of Lorem Ipsum typesetting industry has been the industry's standard dummy text ever since the been when an unknown printer.
          </p>
        </div>

        {/* FILTER OPTIONS */}
        <div className="filter-options flex gap-4 justify-center mb-6 flex-wrap">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 border rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-black text-white'
                  : 'border-black text-black hover:bg-black hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* FILTERED PROJECT GRID */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col items-center justify-center  p-4 rounded-xl"
            >
              <Image
                className="lg:w-[350px] w-full rounded-md"
                width={350}
                height={250}
                src={project.image}
                alt={project.title}
                title={project.title}
              />
              <h3 className="text-lg mt-4 font-semibold">{project.title}</h3>
              <p className="text-sm text-gray-500">{project.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Page
