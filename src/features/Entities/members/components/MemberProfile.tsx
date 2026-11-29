"use client";

import { useState } from "react";
import { Kicker, Mark, PaperCard, PhotoPrint } from "@/shared/components/editorial";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { StaggerGroup } from "@/shared/components/animations/StaggerGroup";
import type { TeamMember } from "@/features/Entities/members/types/member.types";
import { PhotoStory } from "./PhotoStory";

interface MemberProfileProps {
  member: TeamMember;
}

export function MemberProfile({ member }: MemberProfileProps) {
  const { profile } = member;
  const [preferredLang, setStoryLang] = useState<"en" | "km">("en");

  const storyLang =
    profile?.biography && profile?.khmerBiography
      ? preferredLang
      : profile?.khmerBiography
        ? "km"
        : "en";

  const socialLinks = (
    [
      ["LinkedIn", profile?.socialLinks?.linkedin],
      ["Twitter", profile?.socialLinks?.twitter],
      ["Facebook", profile?.socialLinks?.facebook],
    ] as const
  ).filter(([, href]) => !!href);

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop w-full min-w-0 [overflow-wrap:anywhere] [&_.material-symbols-outlined]:whitespace-nowrap flex flex-col gap-16 md:gap-20 pb-12">
      {/* Profile summary: everything a visitor needs first, with no scrolling or reveal animation. */}
      <section
        aria-labelledby="member-name"
        className="mx-auto grid w-full max-w-5xl grid-cols-1 items-start gap-6 md:grid-cols-12 md:gap-10"
      >
        {member.image && (
          <PhotoPrint
            alt={member.photos?.[0]?.alt || `${member.name} — ${member.role} at YAD`}
            src={member.image}
            sizes="(max-width: 768px) 100vw, 410px"
            preload
            tilt="none"
            ratio="aspect-square md:aspect-auto md:min-h-64 md:flex-1"
            className="mx-auto flex w-full max-w-sm flex-col md:col-span-5 md:max-w-none md:self-stretch [&_img]:object-top"
          />
        )}

        <PaperCard
          as="div"
          className={`min-w-0 self-stretch [overflow-wrap:anywhere] [&>div]:gap-5 ${member.image ? "md:col-span-7" : "md:col-span-12"}`}
        >
          <header>
            <Kicker className="mb-3">{member.role}</Kicker>
            <h1
              id="member-name"
              className="text-4xl font-semibold leading-tight tracking-tight text-primary lg:text-5xl"
            >
              {member.name}
            </h1>
            {member.description && (
              <p className="mt-3 text-base font-normal leading-relaxed text-on-surface-variant">
                {member.description}
              </p>
            )}
          </header>

          {profile?.quote && (
            <blockquote className="border-l-2 border-primary pl-5">
              <p className="text-lg font-normal leading-relaxed tracking-tight text-on-surface">
                &ldquo;{profile.quote}&rdquo;
              </p>
            </blockquote>
          )}

          {(profile?.vision || !!profile?.experience?.length) && (
            <div className="flex flex-col gap-5 border-t border-outline-variant/30 pt-5">
              {profile.vision && (
                <div>
                  <h2 className="kicker-label mb-2 text-primary">Vision</h2>
                  <p className="text-base font-normal leading-relaxed text-on-surface">
                    {profile.vision}
                  </p>
                </div>
              )}

              {!!profile.experience?.length && (
                <div>
                  <h2 className="kicker-label mb-2 text-primary">Experience</h2>
                  <ul className="list-disc space-y-1 pl-5 text-sm font-normal leading-relaxed text-on-surface marker:text-primary">
                    {profile.experience.map((exp, index) => (
                      <li key={index}>{exp}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {socialLinks.length > 0 && (
            <ul className="-mt-2 flex flex-wrap gap-x-5">
              {socialLinks.map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 inline-flex min-h-10 items-center gap-1 text-sm text-primary underline-offset-4 hover:underline"
                  >
                    {label}
                    <span aria-hidden="true" className="material-symbols-outlined text-base">
                      open_in_new
                    </span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </PaperCard>
      </section>

      {/* Biography Section */}
      {(profile?.biography || profile?.khmerBiography) && (
        <RevealOnScroll className="w-full">
          <div className="mx-auto mb-8 flex w-full max-w-5xl flex-col items-start justify-between gap-4 border-b border-outline-variant/30 pb-4 sm:flex-row sm:items-center">
            <h2 className="text-3xl font-semibold tracking-tight text-primary">
              My <Mark>Story</Mark>
            </h2>
            <div className="flex items-center gap-2 bg-surface border border-outline-variant/30 p-1 rounded-md">
              <button
                lang="en"
                disabled={!profile.biography}
                aria-pressed={storyLang === "en"}
                onClick={() => setStoryLang("en")}
                className={`min-h-11 px-4 py-2 text-sm font-semibold rounded-control transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                  storyLang === "en"
                    ? "bg-primary text-on-primary"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
                }`}
              >
                English
              </button>
              <button
                lang="km"
                disabled={!profile.khmerBiography}
                aria-pressed={storyLang === "km"}
                onClick={() => setStoryLang("km")}
                className={`min-h-11 px-4 py-2 text-sm font-semibold rounded-control transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                  storyLang === "km"
                    ? "bg-primary text-on-primary"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
                }`}
              >
                ខ្មែរ
              </button>
            </div>
          </div>
          <PhotoStory
            lang={storyLang}
            name={member.name}
            photos={member.photos ?? []}
            firstShownElsewhere
            text={
              (storyLang === "en"
                ? profile.biography || profile.khmerBiography
                : profile.khmerBiography || profile.biography) ?? ""
            }
          />
        </RevealOnScroll>
      )}

      {!profile?.biography && !profile?.khmerBiography && (member.photos?.length ?? 0) > 1 && (
        <section aria-labelledby="member-photos" className="mx-auto w-full max-w-5xl">
          <h2
            id="member-photos"
            className="mb-6 text-3xl font-semibold tracking-tight text-primary"
          >
            Photos
          </h2>
          <PhotoStory
            lang="en"
            name={member.name}
            photos={member.photos ?? []}
            firstShownElsewhere
            text=""
          />
        </section>
      )}

      {/* Education & Achievements */}
      {((profile?.education && profile.education.length > 0) ||
        (profile?.achievements && profile.achievements.length > 0)) && (
        <section className="mx-auto w-full max-w-5xl">
          <StaggerGroup
            y={28}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mt-12"
          >
            {profile.education && profile.education.length > 0 && (
              <PaperCard tone="butter">
                <div className="flex items-center gap-4 mb-8 border-b border-outline-variant/30 pb-4">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-primary text-2xl"
                  >
                    school
                  </span>
                  <h2 className="text-xl font-semibold m-0 tracking-tight">Education</h2>
                </div>
                <ul className="space-y-4 flex-grow">
                  {profile.education.map((edu, i) => (
                    <li key={i} className="flex gap-4 items-start font-normal text-sm">
                      <span
                        aria-hidden="true"
                        className="material-symbols-outlined text-base mt-1 text-primary shrink-0"
                      >
                        check
                      </span>
                      <span className="leading-relaxed">{edu}</span>
                    </li>
                  ))}
                </ul>
              </PaperCard>
            )}

            {profile.achievements && profile.achievements.length > 0 && (
              <PaperCard tone="sky">
                <div className="flex items-center gap-4 mb-8 border-b border-outline-variant/30 pb-4">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-primary text-2xl"
                  >
                    emoji_events
                  </span>
                  <h2 className="text-xl font-semibold m-0 tracking-tight">Achievements</h2>
                </div>
                <ul className="space-y-4 flex-grow">
                  {profile.achievements.map((ach, i) => (
                    <li key={i} className="flex gap-4 items-start font-normal text-sm">
                      <span
                        aria-hidden="true"
                        className="material-symbols-outlined text-base mt-1 text-primary shrink-0"
                      >
                        stars
                      </span>
                      <span className="leading-relaxed">{ach}</span>
                    </li>
                  ))}
                </ul>
              </PaperCard>
            )}
          </StaggerGroup>
        </section>
      )}
    </div>
  );
}
