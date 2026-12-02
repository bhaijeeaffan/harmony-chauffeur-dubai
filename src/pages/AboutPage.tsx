import React from 'react';
import { CHAUFFEUR_TEAM } from '../data/content';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';
import { LiquidButton, SectionDivider } from '../components/LiquidButton';

export const AboutPage: React.FC = () => {
  const { navigate } = useApp();

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-10">
      {/* Story Hero */}
      <section className="rounded-[36px] md:rounded-[48px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#8FA3BD]">
            OUR STORY · FOUNDED IN DUBAI
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-extralight tracking-[-0.03em]">
            quiet poise in motion.
          </h1>
          <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#9C9EA6] leading-relaxed">
            HARMONY CHAUFFEUR was founded in Downtown Dubai with a singular belief: luxury ground travel should feel less like transit and more like an architectural extension of your hotel suite or private study.
          </p>
          <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#9C9EA6] leading-relaxed">
            Rather than loud branding or rushed handoffs, we obsess over micro-details—unhurried acceleration, calibrated cabin air, multilingual hospitality, and real-time aviation dispatch across DXB, DWC, and AUH.
          </p>
          <div className="pt-2">
            <LiquidButton label="MEET THE FLEET" onClick={() => navigate({ page: 'fleet' })} />
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[16/11] rounded-[30px] overflow-hidden bg-[#ECECEF] dark:bg-[#141518]">
            <SafeImage
              src="/src/assets/images/dubai_chauffeur_skyline_1796162313072.webp"
              alt="Harmony Chauffeur welcoming guest with Dubai skyline"
              priority
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="rounded-[36px] md:rounded-[44px] bg-[#E8E9EC] dark:bg-[#24262B] border border-black/6 dark:border-white/8 p-8 sm:p-12 text-center">
        <p className="font-display text-2xl sm:text-4xl font-light uppercase leading-[1.35] max-w-4xl mx-auto">
          OUR MISSION IS TO TURN EVERY KILOMETER BETWEEN RUNWAY AND RESIDENCE INTO{' '}
          <span className="inline-block px-4 py-0.5 rounded-full bg-white dark:bg-[#1B1C20] font-normal mx-1">
            CALM
          </span>{' '}
          AND{' '}
          <span className="inline-block px-4 py-0.5 rounded-full bg-[#7FBFAE]/35 font-normal mx-1">
            RESTORATIVE
          </span>{' '}
          TIME.
        </p>
      </section>

      {/* Chauffeur Leadership Team */}
      <section>
        <SectionDivider
          label="CHAUFFEUR LEADERSHIP"
          onAction={() => navigate({ page: 'contact' })}
          actionAriaLabel="Contact our team"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CHAUFFEUR_TEAM.map((member, idx) => (
            <div
              key={member.name}
              className="rounded-[34px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-7 sm:p-8 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono-tech text-[#8A8A8F] mb-4">
                  <span>0{idx + 1}</span>
                  <span>{member.languages}</span>
                </div>
                <h2 className="font-display text-2xl font-normal text-[#1A1A1A] dark:text-white">
                  {member.name}
                </h2>
                <p className="text-xs font-mono-tech uppercase tracking-wider text-[#8FA3BD] mt-1">
                  {member.role}
                </p>
                <p className="text-sm text-[#6E6E73] dark:text-[#9C9EA6] mt-4 leading-relaxed">
                  {member.bio}
                </p>
              </div>
              <p className="pt-4 border-t border-black/6 dark:border-white/10 text-xs text-[#6E6E73] dark:text-[#9C9EA6]">
                {member.experience}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
