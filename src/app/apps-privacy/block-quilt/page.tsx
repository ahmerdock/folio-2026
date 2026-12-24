import type { Metadata } from "next";
import { ROUTES } from "@/constants/routes";
import { BLOCK_QUILT_POLICY } from "@/data/privacy-policies";
import { PrivacyPolicyPage } from "@/features";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Block Quilt Privacy Policy | Ahmer Dock",
  description:
    "Block Quilt stores your progress on your phone and shows ads from Google. Read how the game handles your information.",
  path: `${ROUTES.APPS_PRIVACY}/block-quilt`,
});

export default function Page() {
  return <PrivacyPolicyPage policy={BLOCK_QUILT_POLICY} />;
}
