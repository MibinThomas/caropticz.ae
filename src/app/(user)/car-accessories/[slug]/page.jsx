import Banner from '@/src/components/contact/Banner';
import Image from 'next/image';
import React from 'react';
import { accessoriesData } from '@/src/components/accessories/accessories-data.js';

export default async function AccessoriesDetail({ params }) {
    const slug = params.slug;
    const data = accessoriesData.find((item) => item.slug === slug);

    const slugTitle = slug.split('-').join(' ');
    return (
        <section className='w-full min-h-screen dark:bg-black bg-white'>
            <Banner
             title={"Car Accessories"}
              src={'/assets/images/banners/banner5.webp'}
                path={'/car-accessories'}
                subTitle={slugTitle}
                subPath={`/car-accessories/${slug}`}
              />
            <div className="container px-4 py-8">
                <div className="grid lg:grid-cols-12 grid-cols-1 gap-6">
                    <div className="lg:col-span-9 col-span-1">
                        <div className='service-detail flex flex-col gap-4'>
                            <h1 className='dark:text-white font-semibold text-[30px] uppercase'>{data.title}</h1>
                            <p className='dark:text-white text-[16px] leading-8 text-black text-justify'>{data.desc}</p>
                        </div>

                        <div className='service_img mt-5'>
                            <Image
                                src={data.image}
                                alt="service"
                                width={1200}
                                height={400}
                                className='w-full h-[400px] object-cover rounded-lg'
                            />
                        </div>

                        {data.services_detailed?.length > 0 && (
                            <div className="mt-8 flex flex-col gap-8">
                                {data.services_detailed.map((service) => (
                                    <div key={service.id} className="service_content flex flex-col gap-4">
                                        <h4 className="dark:text-white text-black font-semibold text-[20px] uppercase">
                                            <span className="me-2">{service.id}.</span>
                                            {service.title}
                                        </h4>
                                        <p className="text-gray-700 text-[14px] dark:text-gray-300">
                                            {service.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
