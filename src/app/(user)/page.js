//src/app/page.js

"use client";
import LatestNews from "@/src/components/home/LatestNews";
import Services from "@/src/components/home/ourServices/Services";
import CarBrands from "@/src/components/home/carBrand/CarBrands";
import Cta from "@/src/components/home/cta/CTA";
import EnjoyBrand from "@/src/components/home/enjoy/EnjoyBrand";
import RegisterForm from "@/src/components/home/forms/RegisterForm";
import Reviews from "@/src/components/home/review/Reviews";
import OurTeam from "@/src/components/home/team/OurTeam";
import ReferralCTA from "@/src/components/home/referral/ReferralCTA";
import BeforeAndAfter from "@/src/components/home/beforeAfter/BeforeAndAfter";
import GoogleReviews from "@/src/components/home/review/GoogleReviews";
import HeroSlider from "@/src/components/home/hero/HeroSlider";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <CarBrands />
      <EnjoyBrand />
      <Services />
      <Cta />
      <BeforeAndAfter />
      {/* <BookingFlow /> */}
      <RegisterForm />
      <GoogleReviews />
      {/* <Reviews /> */}
      <OurTeam />
      <ReferralCTA />
      {/* <LatestNews /> */}
      {/* <ImageSlider /> */}
    </>
  );
}
