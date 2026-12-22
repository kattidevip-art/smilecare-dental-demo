import Image from "next/image";
import { site } from "@/lib/site";
import { PinIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="home" aria-labelledby="home-heading" className="bg-teal-light">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pb-24 lg:pt-0">
        <div className="self-center lg:pt-14">
          <h1
            id="home-heading"
            data-hero="title"
            className="text-[2.6rem] font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-[4rem]"
          >
            Your Smile Deserves the Best Care.
          </h1>
          <p data-hero="item" className="mt-6 max-w-[34rem] text-lg leading-relaxed text-heading/85">
            Welcome to SmileCare Dental, where comfortable dental care meets
            friendly service. From routine check-ups to complete smile care,
            we&apos;re here to help you smile with confidence.
          </p>
          <div data-hero="item" className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              data-button
              href="#contact"
              className="rounded-full transition-colors bg-teal-dark px-7 py-4 text-center font-semibold text-white hover:bg-heading"
            >
              Book Your Appointment
            </a>
            <a
              data-button
              href="#services"
              className="rounded-full transition-colors border border-teal-dark bg-white px-7 py-4 text-center font-semibold text-teal-dark hover:border-heading hover:text-heading"
            >
              Explore Our Services
            </a>
          </div>
          <p data-hero="item" className="mt-7 flex items-center gap-2 font-medium text-heading">
            <span className="text-teal-dark">
              <PinIcon />
            </span>
            {site.location}
            <span className="rounded-md bg-white px-2 py-0.5 text-sm">
              Demo location
            </span>
          </p>
        </div>

        {/* The teal shape sits lower than the photo, leaving a smile-shaped curve. */}
        <div className="relative pb-5 lg:pb-7">
          <div data-hero="curve" className="smile-shape absolute inset-x-px bottom-0 top-10 bg-teal" />
          <div className="smile-shape relative aspect-[5/4] overflow-hidden bg-line lg:aspect-auto lg:h-[36rem]">
            <Image
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1600&q=80"
              alt="Bright dental treatment room with a teal dental chair, white cabinets and a large window"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1152px) 520px, (min-width: 1024px) 46vw, 100vw"
              className="object-cover object-[45%_50%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
