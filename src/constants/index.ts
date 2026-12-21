import {
  GithubIcon,
  LinkedinIcon,
  RedditIcon,
  WhatsappIcon,
} from "@/assets/icons";
import { INavLink, ISocialLink } from "@/interfaces";
import { ROUTES } from "./routes";

export const BRAND_NAME = "AHMERDOCK";
export const BRAND_TEXT = `// ${BRAND_NAME}`;

// Single source for the WhatsApp number — the wa.me link (social icon, about
// CTA) and the display/tel: format (menu contact bar) both derive from this
// rather than each hardcoding their own copy of the same digits.
const WHATSAPP_COUNTRY_CODE = "92";
const WHATSAPP_LOCAL_NUMBER = "3154806474";
export const WHATSAPP_LINK = `https://wa.me/+${WHATSAPP_COUNTRY_CODE}${WHATSAPP_LOCAL_NUMBER}`;
export const WHATSAPP_PHONE_INTL = `+${WHATSAPP_COUNTRY_CODE} ${WHATSAPP_LOCAL_NUMBER}`;

export const CONTACT_EMAIL = "contact@ahmerdock.com";

// The Google Business Profile: its registered name and its permanent Maps
// address (share.google short links can change).
export const BUSINESS_NAME = "A.Dock";
export const GOOGLE_PROFILE_URL =
  "https://www.google.com/maps?cid=1321017034574372087";

export const SOCIAL_LINKS: ISocialLink[] = [
  {
    label: "Whatsapp",
    href: WHATSAPP_LINK,
    Icon: WhatsappIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ahmerdock/",
    Icon: LinkedinIcon,
  },
  {
    label: "GitHub",
    href: "https://github.com/ahmerdock",
    Icon: GithubIcon,
  },
  {
    label: "Reddit",
    href: "https://www.reddit.com/user/ahmerdock/",
    Icon: RedditIcon,
  },
];

export const MENU_NAV_LINKS: INavLink[] = [
  { label: "HOME", href: ROUTES.HOME },
  { label: "ABOUT", href: ROUTES.ABOUT },
  { label: "WORKS", href: ROUTES.WORKS },
  { label: "SERVICES", href: ROUTES.SERVICES },
  { label: "CONTACT", href: ROUTES.CONTACT },
];
