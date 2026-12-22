import type { Metadata } from "next";
import { ROUTES } from "@/constants/routes";
import { HEISTORY_POLICY } from "@/data/privacy-policies";
import { PrivacyPolicyPage } from "@/features";

export const metadata: Metadata = {
  title: "Heistory Privacy Policy | Ahmer Dock",
  description:
    "Heistory shows ads, with a one-time purchase to remove them. Read what the game sends off your phone, who handles it, how long it is kept and how to delete it.",
  alternates: { canonical: `${ROUTES.APPS_PRIVACY}/heistory` },
};

export default function Page() {
  return <PrivacyPolicyPage policy={HEISTORY_POLICY} />;
}
