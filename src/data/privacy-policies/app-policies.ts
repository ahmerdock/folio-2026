import { IAppPolicyLink } from "@/interfaces";
import { BLOCK_QUILT_POLICY } from "./block-quilt";
import { COUCH_BEAM_POLICY } from "./couch-beam";
import { HEISTORY_POLICY } from "./heistory";
import { PAY_SLICE_POLICY } from "./pay-slice";
import { SIMPLI_NOTI_POLICY } from "./simpli-noti";

export const APP_POLICIES: IAppPolicyLink[] = [
  {
    slug: "pay-slice",
    name: "Pay Slice",
    description: "Expense planning app. No account, optional Drive backup.",
    lastUpdated: PAY_SLICE_POLICY.lastUpdated,
  },
  {
    slug: "couch-beam",
    name: "Couch Beam",
    description: "Remote control for Android TV and Google TV.",
    lastUpdated: COUCH_BEAM_POLICY.lastUpdated,
  },
  {
    slug: "simpli-noti",
    name: "Simpli Noti",
    description: "Reminder app. Reminders are stored only on your device.",
    lastUpdated: SIMPLI_NOTI_POLICY.lastUpdated,
  },
  {
    slug: "heistory",
    name: "Heistory",
    description:
      "Heist game. Ads with a one-time removal, play without an account.",
    lastUpdated: HEISTORY_POLICY.lastUpdated,
  },
  {
    slug: "block-quilt",
    name: "Block Quilt",
    description: "Puzzle game. Play without an account, optional Play Games.",
    lastUpdated: BLOCK_QUILT_POLICY.lastUpdated,
  },
];
