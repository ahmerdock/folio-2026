import { SVGProps } from "react";

export default function RedditIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M12 21C16.4183 21 20 18.3137 20 15C20 11.6863 16.4183 9 12 9C7.58172 9 4 11.6863 4 15C4 18.3137 7.58172 21 12 21Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.3 10.8C5.7 10.1 4.8 9.8 3.9 10.1C2.5 10.5 1.8 12 2.4 13.3C2.7 13.9 3.2 14.3 3.9 14.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.7 10.8C18.3 10.1 19.2 9.8 20.1 10.1C21.5 10.5 22.2 12 21.6 13.3C21.3 13.9 20.8 14.3 20.1 14.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 9L13.2 3.6L16.8 4.4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18.2" cy="4.7" r="1.7" fill="currentColor" />
      <circle cx="9" cy="14" r="1.3" fill="currentColor" />
      <circle cx="15" cy="14" r="1.3" fill="currentColor" />
      <path
        d="M9.2 17.2C10 17.7 11 18 12 18C13 18 14 17.7 14.8 17.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
