"use client";

import { useState } from "react";
import Image from "next/image";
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
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop w-full flex flex-col gap-16 md:gap-20 pb-12">
      {/* Profile summary: everything a visitor needs first, with no scrolling or reveal animation. */}
      <section
        aria-labelledby="member-name"
        className="mx-auto grid w-full max-w-5xl grid-cols-1 items-start gap-6 md:grid-cols-12 md:gap-10"
      >
        {member.image && (
          <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-md border border-outline-variant/30 md:col-span-5 md:max-w-none md:aspect-auto md:self-stretch">
            <Image
              alt={member.photos?.[0]?.alt || `${member.name} — ${member.role} at YAD`}
              src={member.image}
              fill
              sizes="(max-width: 768px) 100vw, 410px"
              className="object-cover object-top"
              preload
            />
          </div>
        )}

        <div className={`flex flex-col gap-5 ${member.image ? "md:col-span-7" : "md:col-span-12"}`}>
          <header>
            <p className="kicker-label mb-3 text-primary">{member.role}</p>
            <h1
              id="member-name"
              className="text-4xl font-light leading-tight tracking-tighter text-on-surface lg:text-5xl"
            >
              {member.name}
            </h1>
            {member.description && (
              <p className="mt-3 text-base font-light leading-relaxed text-on-surface-variant">
                {member.description}
              </p>
            )}
          </header>

          {profile?.quote && (
            <blockquote className="border-l-2 border-primary pl-5">
              <p className="text-lg font-light leading-relaxed tracking-tight text-on-surface">
                &ldquo;{profile.quote}&rdquo;
              </p>
            </blockquote>
          )}

          {(profile?.vision || !!profile?.experience?.length) && (
            <div className="flex flex-col gap-5 border-t border-outline-variant/30 pt-5">
              {profile.vision && (
                <div>
                  <h2 className="kicker-label mb-2 text-primary">Vision</h2>
                  <p className="text-base font-light leading-relaxed text-on-surface">
                    {profile.vision}
                  </p>
                </div>
              )}

              {!!profile.experience?.length && (
                <div>
                  <h2 className="kicker-label mb-2 text-primary">Experience</h2>
                  <ul className="list-disc space-y-1 pl-5 text-sm font-light leading-relaxed text-on-surface marker:text-primary">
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
                    className="inline-flex min-h-10 items-center gap-1 text-sm text-primary underline-offset-4 hover:underline"
                  >
                    {label}
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      open_in_new
                    </span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Biography Section */}
      {(profile?.biography || profile?.khmerBiography) && (
        <RevealOnScroll className="w-full">
          <div className="mx-auto mb-8 flex w-full max-w-5xl flex-col items-start justify-between gap-4 border-b border-outline-variant/30 pb-4 sm:flex-row sm:items-center">
            <h2 className="text-3xl font-light text-on-surface tracking-tight">My Story</h2>
            <div className="flex items-center gap-2 bg-surface border border-outline-variant/30 p-1 rounded-md">
              <button
                lang="en"
                disabled={!profile.biography}
                aria-pressed={storyLang === "en"}
                onClick={() => setStoryLang("en")}
                className={`px-4 py-1.5 text-xs font-bold tracking-widest uppercase rounded-md transition-colors ${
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
                className={`px-4 py-1.5 text-xs font-bold tracking-widest uppercase rounded-md transition-colors ${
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
            className="mb-6 text-3xl font-light tracking-tight text-on-surface"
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
              <div className="bg-surface border border-outline-variant/30 rounded-md flex flex-col h-full p-8 md:p-12">
                <div className="flex items-center gap-4 mb-8 border-b border-outline-variant/30 pb-4">
                  <span className="material-symbols-outlined text-primary text-2xl">school</span>
                  <h3 className="text-xl font-light text-on-surface m-0 tracking-tight">
                    Education
                  </h3>
                </div>
                <ul className="space-y-4 flex-grow">
                  {profile.education.map((edu, i) => (
                    <li
                      key={i}
                      className="flex gap-4 items-start text-on-surface-variant font-light text-sm"
                    >
                      <span className="material-symbols-outlined text-base mt-1 text-primary shrink-0">
                        check
                      </span>
                      <span className="leading-relaxed">{edu}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {profile.achievements && profile.achievements.length > 0 && (
              <div className="bg-surface border border-outline-variant/30 rounded-md flex flex-col h-full p-8 md:p-12">
                <div className="flex items-center gap-4 mb-8 border-b border-outline-variant/30 pb-4">
                  <span className="material-symbols-outlined text-primary text-2xl">
                    emoji_events
                  </span>
                  <h3 className="text-xl font-light text-on-surface m-0 tracking-tight">
                    Achievements
                  </h3>
                </div>
                <ul className="space-y-4 flex-grow">
                  {profile.achievements.map((ach, i) => (
                    <li
                      key={i}
                      className="flex gap-4 items-start text-on-surface-variant font-light text-sm"
                    >
                      <span className="material-symbols-outlined text-base mt-1 text-primary shrink-0">
                        stars
                      </span>
                      <span className="leading-relaxed">{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </StaggerGroup>
        </section>
      )}
    </div>
  );
}
