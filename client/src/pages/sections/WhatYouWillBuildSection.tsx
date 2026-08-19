import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

const instructors = [
  {
    name: "Mr. Hashim Muhammad Nadeem",
    role: "LEAD ML ENGINEER",
    company: "Markaz Technologies (YC W22)",
    image: "/figmaAssets/background-image.png",
    fallback: "HN",
  },
  {
    name: "Mr. Husnain Sattar",
    role: "CHIEF TECHNOLOGY OFFICER",
    company: "at Eynvision",
    image: "/figmaAssets/background-image-1.png",
    fallback: "HS",
  },
];

export const WhatYouWillBuildSection = (): JSX.Element => {
  return (
    <section className="w-full bg-[#f2f2f2] border-t border-b border-[#1212120d]">
      <div className="mx-auto flex min-h-[469px] w-full max-w-[1048px] items-center justify-center px-6 py-16 sm:px-8 md:px-10">
        <div className="flex w-full flex-col items-center gap-16">
          <header className="flex w-full justify-center">
            <h2 className="text-center [font-family:'Lato',Helvetica] text-3xl font-medium leading-9 tracking-[0] text-[#121212]">
              Meet Our Instructors
            </h2>
          </header>
          <div className="grid w-full grid-cols-1 gap-10 md:grid-cols-2 md:gap-[63px]">
            {instructors.map((instructor) => (
              <Card
                key={instructor.name}
                className="border-0 bg-transparent shadow-none"
              >
                <CardContent className="flex items-center gap-6 p-0">
                  <Avatar className="h-24 w-24 shrink-0">
                    <AvatarImage
                      src={instructor.image}
                      alt={instructor.name}
                      className="object-cover"
                    />
                    <AvatarFallback className="[font-family:'Inter',Helvetica] text-sm font-medium text-[#121212]">
                      {instructor.fallback}
                    </AvatarFallback>
                  </Avatar>
                  <article className="flex min-w-0 flex-1 flex-col items-start gap-[3px]">
                    <h3 className="w-full [font-family:'Lato',Helvetica] text-xl font-bold leading-7 tracking-[0] text-[#121212]">
                      {instructor.name}
                    </h3>
                    <p className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase leading-4 tracking-[0.60px] text-[#022082]">
                      {instructor.role}
                    </p>
                    <p className="pt-1 [font-family:'Inter',Helvetica] text-sm font-normal leading-5 tracking-[0] text-[#12121299]">
                      {instructor.company}
                    </p>
                  </article>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
