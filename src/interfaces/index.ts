import { StaticImageData } from "next/image";
import { ComponentType, SVGProps } from "react";

export interface ISocialLink {
  label: string;
  href: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export interface INavLink {
  label: string;
  href: string;
}

export interface IFeaturedWork {
  title: string;
  description: string;
  image: StaticImageData;
  href: string;
  // Text pane and image pane are two shades of the same hue.
  paneColor: string;
  imagePaneColor: string;
}

interface IWorkBase {
  // The URL segment of the project's page (/works/<slug>); unique.
  slug: string;
  title: string;
  description: string;
  tags: string[];
  listImage: StaticImageData;
  // Kept in the code but left off the site: no list entry, no home card, no
  // page, no sitemap entry.
  hidden?: boolean;
}

// A featured work (at most MAX_FEATURED_WORK of them) also carries what the
// home page's stacked cards need; the rest must not.
export type IWork =
  | (IWorkBase & { featured: false })
  | (IWorkBase & {
      featured: true;
      featuredImage: StaticImageData;
      // Text pane and image pane are two shades of the same hue.
      paneColor: string;
      imagePaneColor: string;
    });

// What a project's own page shows, beyond the list fields in IWork.
export interface IWorkDetails {
  slug: string;
  // The facts under the title, e.g. Client, Country.
  meta: { label: string; value: string }[];
  // Buttons under the facts, e.g. a site or the store pages; none shows no
  // buttons.
  links?: { label: string; href: string }[];
  // The technologies the project was built with, shown as chips under the
  // facts.
  stack?: string[];
  // A short marker beside the tags, for a project that is not live yet.
  status?: string;
  bannerImage: StaticImageData;
  challenge: { title: string; lead: string; text: string };
  showcaseImages: [StaticImageData, StaticImageData];
  overview: {
    title: string;
    text: string;
    stats: { value: string; label: string }[];
  };
  descImage: StaticImageData;
  // Each entry is one line of the big scroll-revealed quote.
  quote: string[];
  result: {
    title: string;
    text: string;
    images: StaticImageData[];
    // The section's background, also used for the lines under it.
    bgColor: string;
  };
}

export interface IPolicyTable {
  headers: string[];
  rows: string[][];
}

export interface IPolicyContent {
  paragraphs?: string[];
  listIntro?: string;
  list?: string[];
  // Numbered steps instead of bullets.
  ordered?: boolean;
  table?: IPolicyTable;
  closing?: string[];
}

export interface IPolicySubsection extends IPolicyContent {
  title: string;
}

export interface IPolicySection extends IPolicySubsection {
  // Anchor for deep links, e.g. a Play Console "delete your data" URL.
  id?: string;
  subsections?: IPolicySubsection[];
}

export interface IPrivacyPolicy {
  captionPrefix: string;
  captionEmphasis: string;
  captionSuffix: string;
  // Defaults to "Privacy Policy".
  title?: string;
  // Defaults to "Last updated".
  dateLabel?: string;
  lastUpdated: string;
  intro: string;
  summary: string[];
  sections: IPolicySection[];
  contactText: string;
  contactEmail: string;
}

export interface IAppPolicyLink {
  slug: string;
  name: string;
  description: string;
  lastUpdated: string;
}
