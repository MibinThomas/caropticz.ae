//src/app/(user)/services/[slug]/page.jsx
import Banner from "@/src/components/contact/Banner";
import Image from "next/image";
import React from "react";
import { serviceData } from "@/src/components/services/services-list/service-data";
import { notFound } from "next/navigation";

const metaData = {
  "car-window-tinting": {
    title: "Auto Window Tinting | Expert Vehicle Film Installation Dubai",
    description:
      "Enhance your vehichle's look and cabin comfort with expert window tinting services in Dubai. UV protection and heat control guaranteed.",
  },
  "commercial-window-tinting": {
    title: "Office Glass Tinting | Professional Tint Solutions in Dubai",
    description:
      "Upgrade your workspace with commercial window tinting in Dubai. Reduce heat, glare, and energy costs with sleek, efficient films.",
  },
  "safety-theft-protection-tinting": {
    title: "Security Window Film | Anti-Theft Glass Tinting Dubai",
    description:
      "Get advanced safety and theft protection with reinforced window tinting in Dubai. Secure your vehicle against break-ins and UV damage.",
  },
  "marine-window-tinting": {
    title: "Boat Window Tinting | Marine Glass Protection Dubai",
    description:
      "Shield your boat interior from UV rays and glare with marine-grade tinting in Dubai. Fade protection and clear views on the water.",
  },
  "ship-yacht-window-tinting": {
    title: "Yacht Tint Film | Premium Marine Tinting Services Dubai",
    description:
      "Luxury ship and yacht tinting in Dubai for solar control and privacy. Enhance marine comfort with saltwater-resistant film.",
  },
  "paint-protection-film": {
    title: "Car Paint Film | Clear PPF Installation Experts Dubai",
    description:
      "Defend your car's finish with high-quality paint protection film in Dubai. Invisible shield against chips, scratches, and sun damage.",
  },
  "body-fence-protection-film": {
    title: "Body Paint Shield | Exterior Film Application in Dubai",
    description:
      "Protect your vehicle's body with durable fence film in Dubai. Long-lasting surface coverage with a sleek, seamless finish.",
  },
  "coloured-paint-protection-film": {
    title: "Coloured PPF Wraps | Gloss & Matte Car Coatings Dubai",
    description:
      "Get vibrant protection with coloured PPF wraps in Dubai. Custom hues and textured finishes for standout vehicle style.",
  },
  "vinyl-wrapping": {
    title: "Car Vinyl Wraps | Custom Styling & Finish in Dubai",
    description:
      "Revamp your car's appearance with vinyl wraps in Dubai. Choose matte, chrome, or gloss finishes for a custom exterior.",
  },
  "customized-wrapping": {
    title: "Bespoke Car Wraps | Unique Vehicle Styling in Dubai",
    description:
      "Turn heads with fully customized car wraps in Dubai. Tailored designs, premium vinyl, and expert installation for standout looks.",
  },
};

export async function generateMetadata({ params }) {
  const slug = params.slug;

  const data = serviceData.find((item) => item.slug === slug);

  if (!data) {
    return notFound();
  }

  const meta = metaData[slug] || {};

  return {
    title: meta.title || "Caropticz - Premium Automotive Services in Dubai",
    description:
      meta.description ||
      "Explore our wide range of car modification and tinting services in Dubai. Enhance the look and protection of your vehicle.",
    alternates: {
      canonical: `https://www.caropticz.com/services/${slug}`,
    },

    openGraph: {
      title: meta.title || "Caropticz - Premium Automotive Services in Dubai",
      description:
        meta.description ||
        "Explore our wide range of car modification and tinting services in Dubai. Enhance the look and protection of your vehicle.",
      url: `https://www.caropticz.com/services/${slug}`,
      images: [
        {
          url: data.image,
          width: 1200,
          height: 630,
          alt: meta.title || "Caropticz Service",
        },
      ],
      type: "website",
    },
  };
}

export default async function ServiceDetail({ params }) {
  const slug = params.slug;
  const data = serviceData.find((item) => item.slug === slug);
  const slugTitle = slug.split("-").join(" ");

  if (!data) {
    return notFound();
  }

  const meta = metaData[slug] || {};

  return (
    <section className="w-full min-h-screen dark:bg-black bg-white">
      <Banner
        title={"Services"}
        src={"/assets/images/banners/banner5.webp"}
        path={"/services"}
        subTitle={slugTitle}
        subPath={`/services/${slug}`}
      />
      <div className="container px-4 py-8">
        <div className="grid lg:grid-cols-12 grid-cols-1 gap-10 items-center">
          <div className="lg:col-span-7 col-span-1">
            <div className="service-detail flex flex-col gap-4">
              <h1 className="dark:text-white font-semibold text-[30px] uppercase">
                {data.title}
              </h1>
              <p className="dark:text-white text-[16px] leading-8 text-black text-justify">
                {data.desc}
              </p>
            </div>
          </div>
          <div className="lg:col-span-5 col-span-1">
              <div className="service_img relative w-full h-[350px]">
                <Image
                  src={data.image}
                  alt="service"
                  layout="fill"
                  objectFit="cover"
                  className="rounded-lg"
                />
              </div>
          </div>
        </div>
      </div>
    </section>
  );
}
