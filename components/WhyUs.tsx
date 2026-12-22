import { ChatIcon, PinIcon, SmileIcon, ToothLineIcon } from "./Icons";

const features = [
  {
    title: "Friendly Approach",
    description:
      "A welcoming environment designed to make dental visits more comfortable.",
    Icon: SmileIcon,
  },
  {
    title: "Complete Dental Services",
    description: "Explore multiple dental care options in one place.",
    Icon: ToothLineIcon,
  },
  {
    title: "Patient-Focused Care",
    description: "We believe in clear communication and attentive care.",
    Icon: ChatIcon,
  },
  {
    title: "Convenient Location",
    description: "Find SmileCare Dental in Kukatpally, Hyderabad.",
    note: "Demo location",
    Icon: PinIcon,
  },
];

export default function WhyUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="bg-surface py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div>
          <h2
            id="why-us-heading"
            data-reveal
            className="text-3xl font-extrabold leading-tight tracking-tight sm:text-[2.75rem]"
          >
            Why Choose SmileCare Dental?
          </h2>
          <p data-reveal className="mt-4 text-lg leading-relaxed text-heading/85">
            Your comfort and dental care matter to us.
          </p>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2">
          {features.map(({ title, description, note, Icon }) => (
            <li
              key={title}
              data-reveal
              className="rounded-3xl border border-line bg-white p-7"
            >
              <span className="grid size-14 place-items-center rounded-full bg-teal-light text-teal-dark [&>svg]:size-7">
                <Icon />
              </span>
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-2 leading-relaxed">{description}</p>
              {note && (
                <p className="mt-3 text-sm font-medium text-teal-dark">{note}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
