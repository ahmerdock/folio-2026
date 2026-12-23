import { CONTACT_EMAIL } from "@/constants";
import { ROUTES } from "@/constants/routes";
import { IPrivacyPolicy } from "@/interfaces";

export const HEISTORY_DELETE_DATA: IPrivacyPolicy = {
  captionPrefix: "Heistory ",
  captionEmphasis: "(Android)",
  captionSuffix: " Game",
  title: "Delete your data",
  lastUpdated: "December 23, 2026",
  intro:
    "This page explains how to delete your data from Heistory, the stealth heist game on Google Play by Ahmer Dock.",
  summary: [
    "Everyone can delete in the app: Settings, then Delete my data.",
    "Linked Google and can't use the app? Email us from that Google address.",
    "Everything on our server goes at once, and it can't be undone.",
  ],
  sections: [
    {
      title: "Delete it in the app (everyone)",
      ordered: true,
      list: [
        "Open Heistory and make sure the phone is online.",
        "On the heist map, tap the gear to open **Settings**.",
        "Tap **Delete my data**.",
        "Read the list of what is removed, then tap **Delete**.",
      ],
      closing: [
        'When it\'s done, Settings shows a new player name and "Not linked". If the app says "We couldn\'t confirm the delete", the delete most likely went through. If your old name still appears on a leaderboard and you linked Google, email us as below.',
      ],
    },
    {
      title: "Ask us by email (Google-linked players)",
      listIntro: "If you linked Google and can't use the app any more:",
      ordered: true,
      list: [
        `Email ${CONTACT_EMAIL} **from the Google address linked to your player**.`,
        'Put "Delete my Heistory data" in the subject and your player name in the message.',
      ],
      closing: [
        "We check that the email came from the Google address linked to that player name, then send a separate email to that Google address asking you to confirm. Reply to it, and we delete your data within 30 days of your request and email you when it's done. We can't act on a request sent from any other address, or one that isn't confirmed.",
      ],
    },
    {
      title: "If you never linked Google",
      paragraphs: [
        "Use **Delete my data** in the app. Player names are public, so an email can't prove that a player is yours, and we can't delete an anonymous player on request.",
        "If you have already uninstalled the app: uninstalling deletes everything on your phone, but not your data on our server. An anonymous player with no runs and no board entries is deleted automatically after 30 days without using the app. If the player has runs or board entries, the runs are removed over time as newer runs replace them, but the board entries stay. To remove them, delete your data in the app before you uninstall.",
      ],
    },
    {
      title: "What is deleted",
      listIntro: "On our server, all of it, at once:",
      list: [
        "your player account and its Google link (Google account ID, email and basic profile)",
        "your player name and your name-change history",
        "your runs, including the ones other players see as ghosts",
        "your all-time and weekly leaderboard entries",
        "any pending account transfer pass",
        "your upload rate-limit records",
        "this phone's notification token, if you turned notifications on (in-app delete)",
      ],
      closing: [
        "On your phone (in-app delete only): your best times, last runs, queued uploads and cached boards are cleared, session recordings are turned off, and you start over as a new player. Sound, music and haptics settings stay.",
      ],
    },
    {
      title: "What is kept, and for how long",
      list: [
        'Notification tokens are not linked to your account or player name, so an emailed request can\'t find yours. Turn off "New heist notifications" in Settings or use Delete my data to remove it. A token not seen for 180 days is deleted automatically.',
        "**Crash reports** (Sentry) are not linked to your account, so they can't be looked up and deleted for you. They are deleted after 30 days.",
        "**Session recordings** (Microsoft Clarity, only if you turned them on) are not linked to your account either. They are deleted after 30 days; Clarity keeps a small random sample for up to 9 months. A recording can show your player name if it was on screen, even though the recording is not linked to your account.",
        "**App update checks and launch counts** (Expo) carry a random per-install ID, not your account, so they can't be looked up and deleted for you. They are kept as set by [Expo's privacy policy](https://expo.dev/privacy).",
        "**Ad data** is held by Google AdMob, not by us, so we can't delete it for you. Reset your advertising ID in Android Settings > Google > Ads, or manage ad settings at [myadcenter.google.com](https://myadcenter.google.com).",
        "**Your purchase** belongs to your Google Play account and is not removed by deleting your Heistory data. Our server's purchase record holds only a hash of the token with no link to you, so there is nothing of yours to delete there.",
        "**Server backups:** none on our current Supabase plan, so deleted data is gone at once.",
        "Other players' apps may show your old board place until they next download the boards.",
      ],
      closing: [
        "Nothing else is kept. Deleting can't be undone.",
        `More detail: [privacy policy](${ROUTES.APPS_PRIVACY}/heistory#delete-your-data).`,
      ],
    },
  ],
  contactText: "If you have questions about deleting your data, contact us at",
  contactEmail: CONTACT_EMAIL,
};
