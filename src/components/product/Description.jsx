import React from 'react'

function Description() {
  return (
    <section className=''>
        <div className='container bg-white mt-10 md:p-6 rounded-md shadow-lg'>
            <div className='w-full flex space-x-8 border-b pb-5 items-center justify-center text-xl font-medium  '>
                <button> DESCRIPTION</button>
                <button>  ADDITIONAL INFORMATION</button>
                <button> REVIEWS (1)</button>       
            </div>
            <div className='p-7 text-sm md:text-base text-gray-700 leading-loose'>
            <p className="mb-4">
              Opening up your engine’s air supply with a custom air intake is one of the most effective and immediate
              ways to boost your vehicle’s power, torque, and performance. It’s also one of the quickest ways to give
              your engine bay an extra touch of style. Install a K&N 71 Series Blackhawk Air Intake and you’ll get the
              best of both worlds.
            </p>
            <ul className="list-disc ml-5 space-y-2">
              <li>Outfit your engine bay with slick looks and maximum air flow with the K&N Blackhawk Air Intake</li>
              <li>Lightweight, hand-worked aluminum tube</li>
              <li>Provides impressive power and torque gains</li>
              <li>Durable Black powdercoat finish with engraved K&N nameplate</li>
              <li>Black K&N DryFlow Air Filter is free-flowing, washable, and oil-free</li>
            </ul>
            <p className="mt-4">
              The heart of the K&N Blackhawk Intake is its aluminum tube. This lightweight intake tube is shaped and cut
              to precise measurements to perfectly suit your engine. From there it’s hand-worked to remove rough spots,
              powder-coated with a durable Black finish, and outfitted with an engraved K&N nameplate.
            </p>
          </div>

        </div>
        
        </section>
  )
}

export default Description