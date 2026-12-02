import { Caption, CustomButton } from "@/components";
import {
  PRIVACY_CONTACT_TITLE,
  PRIVACY_CTA_HREF,
  PRIVACY_CTA_LABEL,
  PRIVACY_SUMMARY_LABEL,
  PRIVACY_TITLE,
} from "./privacy-policy-page.data";
import PolicySection from "../policy-section";
import PolicyText from "../policy-text";
import { IPrivacyPolicyPageProps } from "./privacy-policy-page.interface";

export default function PrivacyPolicyPage(props: IPrivacyPolicyPageProps) {
  const { policy } = props;
  const {
    captionPrefix,
    captionEmphasis,
    captionSuffix,
    lastUpdated,
    intro,
    summary,
    sections,
    contactText,
    contactEmail,
  } = policy;
  const isSummaryList = summary.length > 1;

  return (
    <main
      id="main-content"
      className="relative overflow-clip px-[5%] pt-32 pb-16 sm:pb-20 md:pt-40 md:pb-28 lg:pb-32">
      <div className="mx-auto w-full max-w-[1680px]">
        <header className="flex flex-col gap-6">
          <Caption
            prefix={captionPrefix}
            emphasis={captionEmphasis}
            suffix={captionSuffix}
          />
          <h1 className="text-(length:--_typography---font-sizes--heading--h4) leading-none font-normal tracking-[-0.01em] uppercase">
            {PRIVACY_TITLE}
          </h1>
          <p className="text-charcoal text-(length:--_typography---font-sizes--body--md)">
            Last updated: {lastUpdated}
          </p>
        </header>

        <div className="mt-12 grid gap-10 lg:mt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <aside className="flex flex-col gap-8 lg:sticky lg:top-32 lg:self-start">
            <p className="text-charcoal max-w-[52ch] text-(length:--_typography---font-sizes--body--md) leading-relaxed">
              {intro}
            </p>

            <div className="rounded-xl border border-ash bg-mist p-6 md:p-8">
              <span className="font-heading text-lime text-2xl tracking-wide uppercase">
                {PRIVACY_SUMMARY_LABEL}
              </span>
              <ul className="mt-3 flex flex-col gap-3">
                {summary.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    {isSummaryList && (
                      <span
                        aria-hidden="true"
                        className="mt-[0.6em] size-2 shrink-0 rounded-full bg-primary"
                      />
                    )}
                    <p
                      className={
                        isSummaryList
                          ? "text-lg leading-snug text-white-secondary"
                          : "text-xl leading-snug font-medium text-white-secondary md:text-2xl"
                      }
                    >
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="flex flex-col">
            {sections.map(
              ({ title, paragraphs, listIntro, list, closing }, index) => (
                <PolicySection key={title} number={index + 1} title={title}>
                  {paragraphs?.map((text) => (
                    <p key={text}>
                      <PolicyText text={text} />
                    </p>
                  ))}
                  {listIntro && (
                    <p className="text-white-secondary">{listIntro}</p>
                  )}
                  {list && (
                    <ul className="flex flex-col gap-3">
                      {list.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-[0.65em] size-2 shrink-0 rounded-full bg-primary"
                          />
                          <span>
                            <PolicyText text={item} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {closing?.map((text) => (
                    <p key={text}>
                      <PolicyText text={text} />
                    </p>
                  ))}
                </PolicySection>
              ),
            )}

            <PolicySection
              number={sections.length + 1}
              title={PRIVACY_CONTACT_TITLE}
            >
              <p>
                {contactText}{" "}
                <a
                  href={`mailto:${contactEmail}`}
                  className="text-white-secondary underline decoration-primary decoration-2 underline-offset-4 break-all"
                >
                  {contactEmail}
                </a>
                .
              </p>
            </PolicySection>

            <CustomButton
              label={PRIVACY_CTA_LABEL}
              href={PRIVACY_CTA_HREF}
              className="mt-6 self-start"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
