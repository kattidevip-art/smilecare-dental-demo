import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
        <Logo />
        <p className="max-w-md text-sm leading-relaxed">
          Demo content. SmileCare Dental is a fictional clinic, and its phone
          number, email and location are examples only.
        </p>
      </div>
    </footer>
  );
}
