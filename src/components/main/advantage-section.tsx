"use client";

import { Icons, IconName } from "@/components/ui/icons";
// import AboutSection from "@/components/main/about-section";

type AdvantageProps = {
  data?: {
    id: number;
    icon: IconName;
    title: string;
  }[];
  aboutData?: {
    id: number;
    title: string;
    description: string;
  } | null;
  showAbout?: boolean;
};

export default function AdvantageSection({ data, aboutData, showAbout = true }: AdvantageProps) {
  return (
    <section>
      <div className="max-w-[1440px] mx-auto lg:px-10 px-5 lg:py-32 py-20">
        <div>
          <div className="flex items-center justify-center flex-wrap gap-5">
            {(data || []).map((card) => {
              const Icon = Icons[card.icon];
              return (
                <div key={card.id} className="bg-gradient-to-r from-[#141720] to-[#1E2028] lg:w-[210px] lg:h-[180px] w-[155px] h-[200px] p-6 rounded-lg">
                  <div className="text-white flex flex-col">
                    <div className="text-right flex justify-end">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="pt-6">
                      <div className="lg:text-xl text-md font-bold min-h-[56px] flex items-center">{card.title}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {/* {showAbout && (
            <div className="lg:pt-32 pt-12">
              <AboutSection data={aboutData} />
            </div>
          )} */}
        </div>
      </div>
    </section>
  );
}
