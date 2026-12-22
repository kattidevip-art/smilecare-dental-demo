import Image from "next/image";
import { site } from "@/lib/site";
import { PinIcon } from "./Icons";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-teal-light py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-line lg:aspect-square">
          <Image
            src="https://images.unsplash.com/photo-1777331903190-341a3dd0441b?w=1400&q=80"
            alt="Dentist talking with a patient in a modern dental office"
            fill
            sizes="(min-width: 1152px) 512px, (min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2
            id="about-heading"
            data-reveal
            className="text-3xl font-extrabold leading-tight tracking-tight sm:text-[2.75rem]"
          >
            Welcome to SmileCare Dental
          </h2>
          <p data-reveal className="mt-6 text-xl leading-relaxed text-heading">
            At SmileCare Dental, we believe every smile deserves attention and
            care. Our goal is to make dental visits feel comfortable, welcoming
            and simple.
          </p>
          <p data-reveal className="mt-5 text-lg leading-relaxed text-heading/85">
            Whether you need a routine check-up or are exploring treatment
            options, we&apos;re here to help you take the next step towards
            better oral health.
          </p>
          <p data-reveal className="mt-8 flex items-center gap-3 rounded-2xl bg-white p-5 font-medium text-heading">
            <span className="text-teal-dark">
              <PinIcon />
            </span>
            {site.location} (Demo Location)
          </p>
        </div>
      </div>
    </section>
  );
}
