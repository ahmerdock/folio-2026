import { CONTACT_EMAIL } from "@/constants";
import { ROUTES } from "@/constants/routes";
import { IPrivacyPolicy } from "@/interfaces";

export const HEISTORY_POLICY: IPrivacyPolicy = {
  captionPrefix: "Heistory ",
  captionEmphasis: "(Android)",
  captionSuffix: " Game",
  dateLabel: "Effective date",
  lastUpdated: "December 24, 2026",
  intro: `This policy covers the Heistory game for Android ("the app"), published on Google Play by Ahmer Dock ("we", "us"). Contact: ${CONTACT_EMAIL}.`,
  summary: [
    "Heistory shows ads after your first few heists, offers one one-time purchase that removes them, and has no analytics beyond an anonymous launch count, and the session recordings you can choose to turn on.",
    "You can play without an account, without giving a name and without an internet connection.",
    "This page lists everything the app sends off your phone, why, who handles it, how long it is kept and how to delete it.",
  ],
  sections: [
    {
      title: "What we collect and why",
      subsections: [
        {
          title: "Your player account (everyone who plays online)",
          list: [
            "**An account ID.** When the phone is online, the app signs in silently and creates an anonymous player account with a random ID. It lets the server know which runs, name and board places are yours. It is not linked to your phone number, contacts or advertising ID.",
            '**Your player name.** Every player gets a generated name made from a reviewed word list and a number, such as "DustyHare17". If you link Google you can type your own name instead. Your name is shown publicly on leaderboards and on the ghosts other players see. We keep a history of name changes with their times, to enforce the limit on changes.',
            "**Your runs.** A finished run (escaped or caught) is uploaded: the heist, your joystick inputs, your positions through the run and the result. The server replays each run to check it, then stores it so other players can see it as a ghost. Runs are shown with your name, never with your account ID.",
            "**Your board entries.** Your best escape time per heist, on the all-time board and on the current week's board.",
            "**Sign-in session records.** Our server provider, Supabase, keeps a record of each sign-in session, including the IP address and the app's user-agent string, to keep you signed in and to protect the service.",
            "**IP address for rate limits.** Each run upload records the IP address it came from (for IPv6, only the first half of the address), with your account ID, to limit how many uploads one player or network can make. These records are deleted after 10 minutes (the next upload by anyone removes older ones).",
          ],
        },
        {
          title: "If you link Google (optional)",
          paragraphs: [
            "Linking Google in Settings lets you keep your player across phones and type your own name.",
          ],
          list: [
            "**Your Google account ID and email address.** Used to sign you back in and shown to you in Settings. The email is never shown to other players.",
            "**Basic profile details Google shares at sign-in.** Google's sign-in also gives us the name and profile picture link on your Google account. We store them with the Google link but do not use or show them.",
          ],
          closing: [
            "We ask Google only for basic sign-in (your email and basic profile). We do not access your Google Drive, contacts or anything else.",
            "If you switch from an anonymous player to a Google account that already has a player, a one-time transfer pass moves your times and runs to that account. The pass expires after 7 days.",
          ],
        },
        {
          title: "Crash reports (everyone, release builds)",
          listIntro:
            "When the app crashes or hits an error, it sends a crash report to Sentry so we can fix it. A report contains:",
          list: [
            "the error and the place in the code where it happened (the stack trace)",
            "the app version, the phone model, the Android version and basic device state (such as free memory)",
            "a short trail of what the app did before the error (screens and network requests, with web addresses cut to their path, without query strings)",
            "a random ID that Sentry's Android SDK creates once per install and attaches to native crash reports (an installation ID). It is not your account ID and is not linked to your name or email.",
          ],
          closing: [
            "We remove the user field, your IP address and request query strings from every report the app's JavaScript sends, and never attach your account ID, player name or email. We have also told Sentry not to store IP addresses. Crash reports are needed to keep the game working, so there is no switch to turn them off.",
          ],
        },
        {
          title: "Session recordings (only if you turn them on)",
          paragraphs: [
            'Settings has a "Share session recordings" switch. It is **off** until you turn it on. When it is on, the app sends Microsoft Clarity a recording of what happens on screen (menus, the map and result screens) while you play, plus your taps and swipes, so we can see where the game goes wrong or is confusing. Clarity hides your email address and anything you type. Other text on screen, such as player names, level numbers and times, is visible in recordings. The heist board itself and the lines between levels on the map do not appear in recordings.',
            "With recordings on, Clarity also receives a random per-install ID it creates, your phone model and Android version, and your IP address, which Clarity uses to work out your approximate location (such as your country). When a crash report is sent while recording is on, it includes a link to the matching recording.",
            "Turning the switch off stops recording at once, and the app does not start Clarity on later launches. Deleting your data also turns it off.",
          ],
        },
        {
          title: "New-heist notifications (only if you turn them on)",
          paragraphs: [
            "The app can tell you when new heists arrive. It is off unless you say yes to the one-time question or turn on \"New heist notifications\" in Settings, and Android asks for its own permission. When it is on, the app gets a push token: an address Expo creates for this install so a message can reach your phone. Our server stores the token, the app's update version and the dates it was first and last seen. It is not stored with your account ID, player name or email. To send a message, we give the token to Expo, which delivers it through Google's Firebase Cloud Messaging.",
            'Turning the switch off removes the token from our server; if the phone is offline, the app removes it the next time it can. "Delete my data" does the same. A token not seen for 180 days is deleted automatically, as is one that Google reports as no longer in use.',
          ],
        },
        {
          title: "App updates and launch counts (everyone, release builds)",
          paragraphs: [
            "To deliver fixes without a store update, the app asks Expo for an update when it starts. Each check sends a random ID that Expo's library creates once per install (the EAS client ID), your platform (Android) and the app's build version, and Expo sees your IP address. Each time the app starts from closed, it also sends Expo one launch event with that same ID, the app version, the platform and your Android version, so we can count how many people play and on which versions. The ID is not your account ID and is not linked to your name or email. Both are needed to keep the game working and up to date, so there is no switch to turn them off.",
          ],
        },
        {
          title: "Ads (everyone, until you remove them)",
          paragraphs: [
            'After your fifth finished heist the app shows ads from Google AdMob: a small banner on the map screen and a full-screen ad after some heists. To show them, Google AdMob collects your phone\'s advertising ID (or an app set ID), your IP address, ad interactions, and device and diagnostic details, under [Google\'s privacy policy](https://policies.google.com/privacy). Where the law requires it (for example in the EEA and UK), the app asks for your consent first, and Settings has an "Ad privacy options" row to change your choice. Ads are limited to a PG rating and are not aimed at children. You can reset your advertising ID or opt out of personalised ads in Android Settings > Google > Ads. Buying "Remove ads" stops the ads and the ad SDK start-up.',
            'If you live in the United States: some state privacy laws treat sharing information with advertising partners for personalised ads as a "sale" or "sharing" of personal information, even when no money is paid for it. Where these laws apply, you can opt out at any time in the game under Settings > Ad privacy options, by choosing "Don\'t sell or share my data". You will still see ads, but your information will not be sold or shared to choose them.',
          ],
        },
        {
          title: "Purchases (only if you buy Remove ads)",
          paragraphs: [
            'Google Play handles the payment; we never see your card or your Google account. When you buy, the app sends the purchase token to our server, which checks it with Google Play and records a one-way hash of the token, the product and the time. The record holds no account ID, no name and no order ID, so it cannot be tied to you. To limit abuse, the server briefly keeps a count of checks per player account; those rows expire within an hour. Whether ads are removed is decided on your phone from Google Play\'s own purchase record, so "Restore purchase" in Settings brings it back on a new phone.',
          ],
        },
        {
          title: "Feedback (only if you send it)",
          paragraphs: [
            '"Send feedback" in Settings opens a Google Form in your browser. We receive what you write there, plus your email address and phone model if you choose to add them. We use them only to reply and to improve the game. Google Forms handles the form under [Google\'s privacy policy](https://policies.google.com/privacy). Feedback isn\'t linked to your player account, so "Delete my data" doesn\'t remove it; email us to have it deleted.',
          ],
        },
        {
          title: "What stays on your phone",
          paragraphs: [
            "Your best times, your last runs, your settings, the cached boards and ghosts, and your sign-in session are stored on your phone. The app does not back them up to Google's cloud backup. Uninstalling the app removes them, but **uninstalling does not delete your data on our server**; see [Delete your data](#delete-your-data) below.",
          ],
        },
      ],
    },
    {
      title: "What we don't collect",
      paragraphs: [
        "No contacts, photos, files, precise location, microphone, camera, payment card details or messages. We never see your card or your Google Play account: Google handles the payment. The app has no chat.",
      ],
    },
    {
      title: "Who processes your data",
      paragraphs: [
        'We do not sell your data for money. Google AdMob receives data to show ads (see "Ads" and "Purchases" above). These companies process it for us, under their own terms and privacy policies:',
      ],
      table: {
        headers: ["Company", "What it does for us", "Data it handles"],
        rows: [
          [
            "Supabase, Inc.",
            "Hosts the server, database and sign-in",
            "Account ID, name, name history, runs, board entries, Google link, session records, IP address",
          ],
          [
            "Google LLC",
            "Google sign-in, if you link Google",
            "Your Google account ID, email and basic profile",
          ],
          [
            "Functional Software, Inc. (Sentry)",
            "Crash reports",
            "Crash reports and the Sentry installation ID",
          ],
          [
            "650 Industries, Inc. (Expo)",
            "App updates, launch counts, notifications",
            "The EAS client ID, app version, platform, Android version, IP address, push token and message",
          ],
          [
            "Google LLC (Firebase Cloud Messaging)",
            "Delivers notifications, if you turn them on",
            "Push token, message, IP address",
          ],
          [
            "Microsoft Corporation (Clarity)",
            "Session recordings, only if you turn them on",
            "Recordings, taps, device details, the Clarity per-install ID, IP address",
          ],
          [
            "Google LLC (AdMob)",
            "Shows ads, until you remove them",
            "Advertising ID or app set ID, IP address, ad interactions, device and diagnostic details",
          ],
          [
            "Google LLC (Google Play)",
            "Takes payment, confirms Remove ads",
            "The purchase and its token; our server records only a hash of the token",
          ],
        ],
      },
      closing: [
        "Our Supabase server is in Tokyo, Japan (ap-northeast-1). These companies may process data in the United States and other countries.",
        "We may disclose data if the law requires it.",
      ],
    },
    {
      title: "How long we keep it",
      table: {
        headers: ["Data", "Kept"],
        rows: [
          [
            "Account, name, name history, Google link, board entries, sessions",
            "Until you delete your data. An anonymous player with no runs and no board entries who hasn't used the app for 30 days is deleted automatically",
          ],
          [
            "Runs",
            "Until you delete your data, or sooner: each heist keeps only its newest 200 caught runs and 50 escapes (plus the runs of the current top 3), so older runs are removed as new ones arrive",
          ],
          [
            "Weekly board entries",
            "Until the next weekly board starts (Monday 00:00 UTC)",
          ],
          [
            "Push token (notifications)",
            "Until you turn notifications off or delete your data, or 180 days after it was last seen",
          ],
          ["Upload IP records", "10 minutes"],
          ["Transfer passes", "7 days, or until used"],
          [
            "Update checks and launch events (Expo)",
            "Set by Expo, under [Expo's privacy policy](https://expo.dev/privacy)",
          ],
          ["Crash reports (Sentry)", "30 days"],
          [
            "Session recordings (Clarity)",
            "30 days. Clarity keeps a small random sample of recordings, and any we mark as favorites, for up to 9 months",
          ],
          [
            "Server backups",
            "None on our current Supabase plan, so deleted data is gone at once",
          ],
        ],
      },
    },
    {
      id: "delete-your-data",
      title: "Delete your data",
      paragraphs: [
        `Step-by-step guide: [Delete your Heistory data](${ROUTES.APPS_PRIVACY}/heistory/delete-data).`,
        "**In the app:** open Settings and tap **Delete my data**, then **Delete**. This needs an internet connection. It deletes, on our server: your account, your Google link, your name and name history, your runs, your all-time and weekly board entries, any transfer pass and your upload records, and it removes this phone's notification token. It also clears your best times and runs on the phone, turns session recordings off, and starts you over as a new player with a new name. Your sound, music and haptics settings stay. It cannot be undone.",
        `**By email, if you linked Google and can't use the app:** email ${CONTACT_EMAIL} **from the Google address linked to your player**, with your player name. We check that the address matches the one linked to that player and send a separate email to that address asking you to confirm. Once you reply, we delete the same data as the in-app delete within 30 days of your request and email you when it's done. We can't act on requests from any other address, or ones that aren't confirmed.`,
        "**If you never linked Google,** use Delete my data in the app. A player name is public, so an email can't prove the player is yours, and we can't delete an anonymous player on request. An anonymous player with no runs or board entries is deleted automatically after 30 days without using the app.",
        'Notification tokens are not linked to your account or name, so an emailed request can\'t find yours. It is removed when you turn the switch off, use "Delete my data" in the app, or after 180 days unseen.',
        "**What deleting does not remove:** crash reports and session recordings are not tied to your account, so they can't be found and deleted for you; they expire on the schedule above. A recording can show your player name if it was on screen, even though the recording is not linked to your account. Board places other players see update the next time their app downloads the boards.",
      ],
    },
    {
      title: "Children",
      paragraphs: [
        "Heistory is not directed at children under 13, and we do not knowingly collect data from children under 13. If you believe a child under 13 has used the app online, contact us and we will delete the data.",
      ],
    },
    {
      title: "Security",
      paragraphs: [
        "All data the app sends travels over encrypted HTTPS connections. The database is closed to the app except through server functions that act only on your own account, and no function returns another player's account ID.",
      ],
    },
    {
      title: "Changes",
      paragraphs: [
        "If we change this policy, we will update it here and change the effective date. If a change affects what we collect, we will say so in the app's release notes.",
      ],
    },
  ],
  contactText: "If you have questions about this policy, contact us at",
  contactEmail: CONTACT_EMAIL,
};
