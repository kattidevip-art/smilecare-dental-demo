import { site } from "@/lib/site";
import ContactForm from "./ContactForm";
import { MailIcon, PhoneIcon, PinIcon } from "./Icons";

const details = [
  { label: "Phone", value: site.phone, note: "(DEMO NUMBER)", Icon: PhoneIcon },
  { label: "Email", value: site.email, note: "(DEMO EMAIL)", Icon: MailIcon },
  { label: "Location", value: site.location, note: "(DEMO LOCATION)", Icon: PinIcon },
];

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="on-dark bg-teal-dark py-20 text-white lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2
            id="contact-heading"
            data-reveal
            className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-[2.75rem]"
          >
            Let&apos;s Take Care of Your Smile
          </h2>
          <p data-reveal className="mt-4 max-w-md text-lg leading-relaxed">
            Have a question or want to plan your next dental visit? Get in touch
            with SmileCare Dental.
          </p>

          <dl className="mt-10 space-y-6">
            {details.map(({ label, value, note, Icon }) => (
              <div key={label} data-reveal className="grid grid-cols-[1.5rem_1fr] gap-x-4">
                <dt className="col-span-2 grid grid-cols-subgrid items-center">
                  <Icon />
                  <span>{label}</span>
                </dt>
                <dd className="col-start-2 text-lg font-semibold">
                  {value} <span className="text-base font-medium">{note}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div data-reveal className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              data-button
              href={site.phoneHref}
              className="rounded-full transition-colors bg-white px-8 py-4 text-center font-semibold text-teal-dark hover:bg-teal-light"
            >
              Call Now
            </a>
            <a
              data-button
              href={site.emailHref}
              className="rounded-full transition-colors border border-white px-8 py-4 text-center font-semibold text-white hover:bg-heading"
            >
              Email Us
            </a>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
