import { CONTACT_EMAIL } from "@/constants";
import { IPrivacyPolicy } from "@/interfaces";

export const BLOCK_QUILT_POLICY: IPrivacyPolicy = {
  captionPrefix: "Block Quilt ",
  captionEmphasis: "(Android)",
  captionSuffix: " Game",
  lastUpdated: "December 24, 2026",
  intro:
    'This privacy policy explains how the Android game Block Quilt ("the game") handles your information. The game is made by Ahmer Dock ("I", "me").',
  summary: [
    "You can play without an account. Your progress is stored on your phone.",
    "I run no server for the game, and I do not sell your information for money.",
    "The game shows ads from Google, and Google collects some information to do so.",
    "Signing in to Google Play Games is optional.",
  ],
  sections: [
    {
      title: "Information stored on your phone",
      paragraphs: [
        'The game stores your rounds, scores, gems, awards, settings and whether you bought "Remove ads" on your phone. If you sign in to Google Play Games, it also stores your Play Games player ID there. Uninstalling the game deletes all of this from your phone.',
      ],
    },
    {
      title: "Ads",
      listIntro:
        "The game shows ads through Google AdMob. To show ads, measure them and prevent fraud, Google's advertising software automatically collects and shares:",
      list: [
        "your IP address, which can be used to estimate your general location",
        "device identifiers, such as the Android advertising ID and the app set ID, and, where it applies, identifiers related to accounts signed in on the device",
        "how you interact with the game and its ads, such as opening the game, taps and video views",
        "diagnostic information, such as crash logs and app performance",
      ],
      closing: [
        "I do not receive this information about you individually. I see only totals, such as how many ads were shown and what they earned.",
        "Where the law requires it, the game asks for your choice before it loads any ads. You can change that choice later in the game under Settings > Ad privacy choices, which appears where it applies. You can also reset or delete your advertising ID in your phone's settings.",
        'If you live in the United States: some state privacy laws treat sharing information with advertising partners for personalised ads as a "sale" or "sharing" of personal information, even when no money is paid for it. Where these laws apply, you can opt out at any time in the game under Settings > Ad privacy choices, by choosing "Don\'t sell or share my data". You will still see ads, but your information will not be sold or shared to choose them.',
        'If you buy "Remove ads", the game stops loading ads.',
        "Learn more: [How Google uses information from sites or apps that use its services](https://policies.google.com/technologies/partner-sites) and [Google's Privacy Policy](https://policies.google.com/privacy).",
      ],
    },
    {
      title: "Purchases",
      paragraphs: [
        '"Remove ads" is sold through Google Play, and Google handles the payment. I never receive your card or bank details. The game asks Google Play whether you own the purchase. Google also gives me order records, such as the order number, date, price and country, which I use for refunds, support and accounting.',
      ],
    },
    {
      title: "Google Play Games",
      listIntro: "If you sign in to Google Play Games:",
      list: [
        "the game receives your Play Games player ID and display name",
        "your best Classic scores are sent to the game's leaderboard, where other players may see them with your Play Games name and picture, depending on your Play Games profile settings",
        "a copy of your progress is saved to your Google account, so that you can restore it on another phone",
      ],
      closing: [
        "Google also collects information to run and improve Play Games, under Google's Privacy Policy. If you never sign in, no scores or progress are sent.",
      ],
    },
    {
      title: "Feedback",
      paragraphs: [
        "If you email me, I receive your email address and what you write. I use them only to reply and to improve the game.",
      ],
    },
    {
      title: "Crash and performance reports",
      paragraphs: [
        "If you allow your phone to share usage and diagnostics with Google, Google Play may show me crash and performance reports. They do not tell me who you are.",
      ],
    },
    {
      title: "Who information is shared with",
      paragraphs: [
        "Information is shared with Google, as described above, and with the advertising partners Google works with. I share information with nobody else, unless the law requires it.",
      ],
    },
    {
      title: "Why I am allowed to use this information",
      listIntro:
        "Where the law requires a legal basis, such as in the European Economic Area and the United Kingdom, I rely on:",
      list: [
        "your consent, for ads that need it",
        "providing what you asked for, for purchases, the leaderboard and saved progress",
        "my legitimate interest in running and improving the game, for feedback, crash reports and preventing fraud",
        "legal obligations, for purchase records",
      ],
    },
    {
      title: "How long information is kept, and how to delete it",
      list: [
        "**On your phone:** kept until you erase it or uninstall the game. Settings > Erase all progress deletes your progress. Your settings, your purchase and the link to your Play Games player stay.",
        "**Saved progress in your Google account:** if this phone is linked to Play Games, erasing progress also clears the saved copy as soon as the phone is online and signed in.",
        "**Leaderboard scores and other Play Games data:** erasing progress does not remove these. You can delete your data for this game, or your whole Play Games profile, in the settings of your Play Games profile or in your Google Account.",
        "**Emails:** kept as long as needed to deal with your message. Ask me to delete them at any time.",
        "**Purchase records:** kept as long as tax and accounting law requires.",
        "**Information collected by Google:** kept as described in Google's Privacy Policy.",
      ],
    },
    {
      title: "Security",
      paragraphs: [
        "Information sent to Google's advertising and Play Games services is encrypted on the way. Progress on your phone is kept in the game's private storage. No method of storage or transfer is completely secure.",
      ],
    },
    {
      title: "Children",
      paragraphs: [
        "The game is meant for people aged 13 and over. It is not directed at children under 13, and I do not knowingly collect their information. If you believe that a child has sent me information, contact me and I will delete it.",
      ],
    },
    {
      title: "Your rights",
      paragraphs: [
        "Depending on where you live, you may have the right to see, correct, delete or receive a copy of your information, to object to its use or limit it, and to withdraw your consent. Email me to use these rights. For information that Google holds, use your Google Account or contact Google. You can also complain to your local data protection authority.",
      ],
    },
    {
      title: "Changes to this policy",
      paragraphs: [
        "If this policy changes, the new version will be published on this page with a new date.",
      ],
    },
  ],
  contactText: "Questions about privacy:",
  contactEmail: CONTACT_EMAIL,
};
