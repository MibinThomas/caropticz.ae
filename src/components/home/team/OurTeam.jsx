//src/components/home/team/OurTeam.jsx
"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { GrFormView } from "react-icons/gr";
import Details from "./Details"; // Modal component

const teamMembers = [
  {
    name: "Adharsh A",
    title: "Shop Incharge, Window Tinter, PPF Installer",
    img: "/assets/images/team/adharsh.jpg",
    exp: "2+ Years Experience",
  },
  {
    name: "Tazammul Jhinni",
    title: "Shop Incharge, Car Electrician , Window Tinter",
    img: "/assets/images/team/tazammul.jpg",
    exp: "16+ Years Experience",
  },
  {
    name: "Monu Khan",
    title: "Window Tinter, PPF Installer",
    img: "/assets/images/team/monu.jpg",
    exp: "7+ Years Experience",
  },
  {
    name: "Ali Ahamed Akbar Ali",
    title: "Window Tinter, PPF Installer",
    img: "/assets/images/team/no-user-image.jpeg",
    exp: "3+ Years Experience",
  },
  {
    name: "Faiyaj Firoz Khan",
    title: "Window Tinter, PPF Installer",
    img: "/assets/images/team/no-user-image.jpeg",
    exp: "12+ Years Experience",
  },
];

function OurTeam() {
  const [showModal, setShowModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);

  const handleView = (member) => {
    setSelectedMember(member);
    setShowModal(true);
  };

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [showModal]);

  return (
    <section className="w-screen min-h-screen flex items-center justify-center lg:py-30">
      <div className="container">
        <h3 className="text-[14px] text-[#ff330f] font-bold text-center">
          Check Out Our Expert Team
        </h3>
        <h4 className="md:text-[55px] text-[36px] font-bold text-center">
          Our Team
        </h4>

        <div className="flex flex-wrap justify-center gap-6 py-10 my-10">
          {teamMembers.map((member, index) => (
            <div
              key={index + 1}
              className="border border-black/10 relative group rounded-xl overflow-hidden shadow-lg transition-all duration-400 ease-in-out md:w-[25%] hover:w-[28%] w-full h-[400px]"
            >
              <Image
                src={member.img}
                alt={member.name}
                fill
                className="object-cover"
              />
              <div className="flex items-center justify-between absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-4 transition-all duration-500 group-hover:bottom-0">
                <div>
                  <h3 className="text-white text-[15px] font-bold w-max">
                    {member.name}
                  </h3>
                  <p className="text-white text-[12px] italic">
                    {member.title}
                  </p>
                  <span className="text-white text-[12px] italic">
                    {member.exp}
                  </span>
                </div>
                <button
                  className="text-[#ff330f] md:opacity-0 border border-[#fff] p-2.3 bg-white hover:translate-y-[-5px] rounded-full md:group-hover:opacity-100 transition-opacity duration-300"
                  onClick={() => handleView(member)}
                >
                  <GrFormView size={24} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {showModal && selectedMember && (
          <Details
            member={selectedMember}
            onClose={() => setShowModal(false)}
          />
        )}
      </div>
    </section>
  );
}

export default OurTeam;
