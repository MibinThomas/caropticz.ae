//src/components/referral-program/ReferralSteps.jsx
'use client'
import Image from 'next/image'
import React from 'react'

function ReferralSteps() {
    const referalSteps = [
        {
            id: '1',
            title: 'Get a referral link',
            description: 'ur subscribers get a referral link inside your newsletters.',
            img: '/assets/images/referral-steps/step2.svg'
        },
        {
            id: '2',
            title: 'Refer friends to the newsletter',
            description: 'They send the referral link to their friends and ask them to join.',
            img: '/assets/images/referral-steps/step3.svg'
        },
        {
            id: '3',
            title: 'Earn rewards',
            description: 'With every referral milestone they unlock better rewards.',
            img: '/assets/images/referral-steps/step1.svg'
        }

    ]
    return (
        <section className='w-screen lg:py-10 py-20'>
            <div className='container'>
                <div className="referal-steps__container">
                    <div className="steps-title">
                        <h1 className='text-black text-[45px] text-center !font-bold'>How it works</h1>
                    </div>
                    <div className="grid grid-cols-12 gap-4 ">
                        {referalSteps.map((step) => (
                            <div key={step.id} className="lg:col-span-4 col-span-12  flex items-center justify-center h-[400px]">
                                <div className="w-full lg:w-[300px]  h-full ">
                                    <div className='step-img  p-4 flex items-center justify-center'>
                                        <Image  src={step.img} width={1000} height={1000} alt={step.title} className='w-full h-full' />
                                    </div>
                                    <div className="step-content text-center">
                                        <h3 className='text-black text-[17px] !font-bold mb-4'>{step.title}</h3>
                                        <p className='text-black text-[14px] font-normal'>{step.description}</p>
                                    </div>

                                </div>
                            </div>
                        ))
                        }
                    </div>

                </div>
            </div>

        </section>
    )

}

export default ReferralSteps