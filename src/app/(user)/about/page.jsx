"use client";
import Section from "@/src/components/about/Section";
import Banner from "@/src/components/contact/Banner";
import React from "react";
import ServicesList from "@/src/components/services/services-list/ServicesList";

function About() {
  return (
    <section>
      <Banner
        title={"About Us"}
        src={"/assets/images/banners/banner4.webp"}
        path={"/about"}
      />
      <Section />
      <ServicesList />
    </section>
  );
}

export default About;
