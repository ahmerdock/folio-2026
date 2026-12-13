import type { Metadata } from "next";
import { ROUTES } from "@/constants/routes";
import { HEISTORY_DELETE_DATA } from "@/data/privacy-policies";
import { PrivacyPolicyPage } from "@/features";

export const metadata: Metadata = {
  title: "Delete your Heistory data | Ahmer Dock",
  description:
    "How to delete your Heistory data: in the app from Settings, or by email if you linked Google. What is deleted, and what is kept and for how long.",
  alternates: { canonical: `${ROUTES.APPS_PRIVACY}/heistory/delete-data` },
};

export default function Page() {
  return <PrivacyPolicyPage policy={HEISTORY_DELETE_DATA} />;
}
