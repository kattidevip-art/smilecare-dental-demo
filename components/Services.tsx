import {
  BracesIcon,
  CheckupIcon,
  CleaningIcon,
  RootCanalIcon,
  WhiteningIcon,
} from "./Icons";

const services = [
  {
    title: "Teeth Cleaning",
    description: "Keep your teeth fresh and healthy with professional cleaning.",
    Icon: CleaningIcon,
  },
  {
    title: "Braces",
    description:
      "Explore orthodontic care to help improve your smile alignment.",
    Icon: BracesIcon,
  },
  {
    title: "Root Canal Treatment",
    description: "Dental care focused on treating problems inside the tooth.",
    Icon: RootCanalIcon,
  },
  {
    title: "Teeth Whitening",
    description: "Enhance your smile with professional whitening care.",
    Icon: WhiteningIcon,
  },
  {
    title: "General Check-up",
    description:
      "Regular dental check-ups to help maintain good oral health.",
    Icon: CheckupIcon,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2
          id="services-heading"
          data-reveal
          className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight sm:text-[2.75rem]"
        >
          Complete Dental Care for Your Smile
        </h2>
        <p data-reveal className="mt-4 max-w-xl text-lg leading-relaxed">
          Explore our dental services designed to help you maintain a healthy and
          confident smile.
        </p>

        {/* Two wide cards on the first row, three on the second. */}
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {services.map(({ title, description, Icon }, index) => (
            <li
              key={title}
              data-reveal
              className={`overflow-hidden rounded-3xl border border-line bg-white shadow-[0_10px_30px_-18px_rgb(8_127_120/0.35)] ${
                index < 2 ? "lg:col-span-3 lg:flex" : "lg:col-span-2"
              } ${index === 4 ? "sm:col-span-2" : ""}`}
            >
              <div
                className={`grid place-items-center bg-teal-light py-8 ${
                  index < 2 ? "lg:w-44 lg:shrink-0" : ""
                }`}
              >
                <Icon />
              </div>
              <div className="p-7 lg:self-center">
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
