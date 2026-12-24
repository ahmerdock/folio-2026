import { CONTACT_EMAIL } from "@/constants";
import { IPrivacyPolicy } from "@/interfaces";

export const PAY_SLICE_POLICY: IPrivacyPolicy = {
  captionPrefix: "Pay Slice ",
  captionEmphasis: "(Android)",
  captionSuffix: " App",
  lastUpdated: "December 24, 2026",
  intro:
    'Pay Slice ("the app") is an expense planning app for Android, developed by Ahmer Dock ("I", "me"). This policy explains what information the app handles.',
  summary: [
    "Pay Slice doesn't send your personal information to me. Each time you open it, it sends one anonymous launch event, described below. If you choose to turn on Google Drive backup, your budget is saved to your own Google Drive. It never comes to me.",
  ],
  sections: [
    {
      title: "Information the app handles",
      paragraphs: [
        "You enter a monthly income and a list of categories with percentages. This data is saved on your device, in the app's private storage. It is never sent to me, and I cannot see it.",
        "If you use backup, a copy of your income, categories and past months is saved as one file in a hidden folder in your own Google Drive, only when you tap Back up now. It goes straight from your phone to Google. I never receive it and cannot see it.",
      ],
    },
    {
      title: "Information I do not collect",
      paragraphs: [
        "There is no Pay Slice account. Backup is optional and uses Sign in with Google. Your Google account's email is kept only on your phone, to show which account is connected. It is never sent to me.",
      ],
      listIntro: "Pay Slice does not:",
      list: [
        "collect your name, email address, location, contacts, photos, or hardware or advertising identifiers",
        "use advertising or crash-reporting services",
        "show ads",
        "track you across apps or websites",
        "sell your data or share it with third parties, other than the anonymous launch event described below",
      ],
    },
    {
      title: "In-app purchases (tips)",
      paragraphs: [
        "The Help Me tab lets you leave an optional one-time tip. Purchases are processed entirely by Google Play. I do not receive or store your payment details. Google's handling of that information is covered by the Google Play Terms of Service and the Google Privacy Policy. Tips do not unlock any features.",
      ],
    },
    {
      title: "Optional Google Drive backup",
      list: [
        "Permission used: access to Pay Slice's own hidden folder in your Google Drive only (drive.appdata). Pay Slice cannot see or change any of your other files.",
        "What is stored: one backup file with your income, categories and past months. Theme and tips are not included.",
        "When: only when you tap Back up now. Restore replaces this phone's data only after you confirm.",
        "Where: in your Google account, under Google's [Terms](https://policies.google.com/terms) and [Privacy Policy](https://policies.google.com/privacy). It counts toward your Drive storage.",
      ],
      closing: [
        "Pay Slice's use of information received from Google APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.",
      ],
    },
    {
      title: "Internet access",
      paragraphs: [
        "The app requests internet permission only so that Google Play can process tips, so that the links in Settings (my GitHub, LinkedIn, website and feedback form) can open, so that it can send the anonymous launch event described below, and for signing in with Google and saving or reading your backup in Google Drive. Tapping a link opens it in your browser, and that site's own privacy policy applies from then on.",
      ],
    },
    {
      title: "Feedback form",
      paragraphs: [
        "The app contains a link to a feedback form (Google Forms). If you submit it, the information you enter there is handled under [Google's privacy policy](https://policies.google.com/privacy), and I will use it only to respond to you and improve the app.",
      ],
    },
    {
      title: "Anonymous usage analytics",
      paragraphs: [
        "Each time you open the app, it sends a small event to Expo's analytics service (Expo Application Services). The event contains a randomly generated installation identifier, the app version, the Android version and the app's project ID. It contains no name, email, income, categories or location, and it is not used to identify you or for advertising. I use it only to count app launches and see which versions are in use. Expo processes it on my behalf under [Expo's privacy policy](https://expo.dev/privacy).",
      ],
    },
    {
      title: "Data deletion",
      paragraphs: [
        "Your data lives on your device, plus your own Google Drive if you use backup, so you control it fully. Uninstalling does not delete your Google Drive backup. Delete it first in Settings > Backup, or in Google Drive as described below. The anonymous launch events already sent contain no personal information and are not linked to you.",
        "To delete your backup, open Settings > Backup and tap Delete backup. You can also remove it in Google Drive on the web: Settings > Manage apps > Pay Slice > Delete hidden app data.",
        "Disconnect signs you out on this phone. To remove Pay Slice's access entirely, go to your Google Account > Security > Third-party apps. Google may then delete Pay Slice's hidden folder, including your backup.",
        "Android's own cloud backup is still turned off.",
      ],
    },
    {
      title: "Children's privacy",
      paragraphs: [
        "Pay Slice is not directed at children under 13, and I do not knowingly collect personal information from anyone.",
      ],
    },
    {
      title: "Changes to this policy",
      paragraphs: [
        "If this policy changes, I will update the date at the top of this page. Continued use of the app after a change means you accept the updated policy.",
      ],
    },
  ],
  contactText: "If you have questions about this policy, contact me at",
  contactEmail: CONTACT_EMAIL,
};
