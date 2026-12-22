import type { ReactNode } from "react";

const TOOTH =
  "M12 5.2c-1.6-1.2-3-1.7-4.4-1.7C5 3.5 3.2 5.6 3.2 8.3c0 2 .8 3.3 1.3 5 .6 2 .6 7.2 2.8 7.2 2 0 1.6-5.8 4.7-5.8s2.7 5.8 4.7 5.8c2.2 0 2.2-5.2 2.8-7.2.5-1.7 1.3-3 1.3-5 0-2.7-1.8-4.8-4.4-4.8-1.4 0-2.8.5-4.4 1.7Z";

/* Service icons all share one tooth drawing, plus a detail for the treatment. */
function ToothIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="size-20"
      fill="none"
      stroke="#087F78"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        d={TOOTH}
        transform="translate(3 7) scale(1.65)"
        fill="#fff"
        strokeWidth="1.212"
      />
      {children}
    </svg>
  );
}

export const CleaningIcon = () => (
  <ToothIcon>
    <path
      d="M39 4c.8 4 2 5.2 6 6-4 .8-5.2 2-6 6-.8-4-2-5.2-6-6 4-.8 5.2-2 6-6Z"
      fill="#0F9D94"
      stroke="none"
    />
    <path
      d="M42.5 20c.4 2 1 2.6 3 3-2 .4-2.6 1-3 3-.4-2-1-2.6-3-3 2-.4 2.6-1 3-3Z"
      fill="#0F9D94"
      stroke="none"
    />
    <path d="M13.5 19c.4-1.8 1.4-2.8 3-3.2" stroke="#0F9D94" />
  </ToothIcon>
);

export const BracesIcon = () => (
  <ToothIcon>
    <path d="M2 23h41" stroke="#0F9D94" />
    <rect x="17.5" y="18" width="10.5" height="10" rx="2.5" fill="#0F9D94" stroke="#fff" />
    <path d="M22.75 21v4" stroke="#fff" />
  </ToothIcon>
);

export const RootCanalIcon = () => (
  <ToothIcon>
    <path
      d="M15.5 20c2.5-1.5 4.8.8 7.3.8s4.8-2.3 7.3-.8c2 1.3.6 4.5 0 6.5-.5 1.8-.6 4-.8 6.5M15.5 20c-2 1.3-.6 4.5 0 6.5.5 1.8.6 4 .8 6.5M15.8 26.5c2-1.8 4.3-2.7 7-2.7s5 .9 7 2.7"
      stroke="#0F9D94"
    />
  </ToothIcon>
);

export const WhiteningIcon = () => (
  <ToothIcon>
    <path d="M22.8 2v5M9.5 4.5l2.5 4M36 4.5l-2.5 4" stroke="#0F9D94" strokeWidth="2.5" />
    <path d="M13.5 22c0-3.2 1.2-5.2 3.7-5.8" stroke="#0F9D94" />
  </ToothIcon>
);

export const CheckupIcon = () => (
  <ToothIcon>
    <circle cx="36.5" cy="33.5" r="9" fill="#0F9D94" stroke="#E6F7F5" />
    <path d="m32.5 33.7 2.8 2.8 5-5.4" stroke="#fff" />
  </ToothIcon>
);

/* Simple line icons used in the other sections. */
function LineIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-6 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const SmileIcon = () => (
  <LineIcon>
    <circle cx="12" cy="12" r="9" />
    <path d="M7.5 13.5c.8 2.2 2.4 3.5 4.5 3.5s3.7-1.3 4.5-3.5M9 9.2v.3M15 9.2v.3" />
  </LineIcon>
);

export const ToothLineIcon = () => (
  <LineIcon>
    <path d={TOOTH} />
  </LineIcon>
);

export const ChatIcon = () => (
  <LineIcon>
    <path d="M20.5 11.5c0 4.1-3.8 7.5-8.5 7.5-1.2 0-2.4-.2-3.4-.6L4 20l1.3-3.6c-1.1-1.3-1.8-3-1.8-4.9C3.5 7.4 7.3 4 12 4s8.5 3.4 8.5 7.5Z" />
    <path d="M8.5 10h7M8.5 13.5h4.5" />
  </LineIcon>
);

export const PinIcon = () => (
  <LineIcon>
    <path d="M12 21.5s7-6 7-11.5a7 7 0 1 0-14 0c0 5.5 7 11.5 7 11.5Z" />
    <circle cx="12" cy="10" r="2.5" />
  </LineIcon>
);

export const PhoneIcon = () => (
  <LineIcon>
    <path d="M8.3 3.5H5.5a2 2 0 0 0-2 2.2C4.2 13.5 10.5 19.8 18.3 20.5a2 2 0 0 0 2.2-2v-2.8l-4.5-1.9-1.9 2.1a13 13 0 0 1-6-6l2.1-1.9-1.9-4.5Z" />
  </LineIcon>
);

export const MailIcon = () => (
  <LineIcon>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="m4 7.5 8 6 8-6" />
  </LineIcon>
);
