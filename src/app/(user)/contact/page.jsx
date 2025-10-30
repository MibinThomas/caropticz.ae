// src/app/contact/page.jsx

"use client";
import ContactBanner from "@/src/components/contact/ContactBanner";
import Form from "@/src/components/contact/Form";
import Map from "@/src/components/contact/Map";
import Script from "next/script";
import React from "react";

function page() {
  return (
    <>
      <Script id="contact-conversion-tracking" strategy="afterInteractive">
        {`
          gtag('event', 'conversion', {'send_to': 'AW-16919636557/t-l9CJ7sm8MaEM3U9IM_'});
        `}
      </Script>
      <div>
        <ContactBanner title={"Contact"} />
        <Form />
        <Map />
      </div>
    </>
  );
}

export default page;
