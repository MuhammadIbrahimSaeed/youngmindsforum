import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";

const textFieldData = [
  {
    id: "full-name",
    label: "Full Name *",
    placeholder: 'e.g "Ahmed Shoaib"',
    type: "text",
  },
  {
    id: "email",
    label: "Email *",
    placeholder: 'Email: "name@company.com"',
    type: "email",
  },
  {
    id: "mobile",
    label: "Mobile/WhatsApp Number*",
    placeholder: '"+92 3xx xxxxxxx"',
    type: "tel",
    leading: true,
  },
  {
    id: "job-title",
    label: "Current Job Title & Organization*",
    placeholder: '"e.g. Operations Manager at ABC Corp"',
    type: "text",
  },
  {
    id: "linkedin",
    label: "LinkedIn Profile Link (Optional)",
    placeholder: 'URL "linkedin.com/in/yourprofile"',
    type: "url",
  },
  {
    id: "qualification",
    label: "Highest Qualification*",
    placeholder: "Enter your education level...",
    description: "E.g Bachelors, Masters etc.",
    type: "text",
  },
  {
    id: "industry",
    label: "Industry/Department*",
    placeholder: "e.g. HR, Supply Chain, Finance",
    type: "text",
  },
] as const;

const learningModes = [
  {
    id: "onsite",
    label: "Onsite",
    detail: "(DHA-2, Islamabad)",
  },
  {
    id: "online",
    label: "Online (Live via Zoom)",
  },
] as const;

const freelanceInterestOptions = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
] as const;

export const ApplicationFormSection = (): JSX.Element => {
  const [learningMode, setLearningMode] = useState<string>("");
  const [freelanceInterest, setFreelanceInterest] = useState<string>("");

  return (
    <section className="relative w-full bg-white px-4 py-8 sm:px-6 md:px-10 lg:px-[82px] lg:py-12">
      <div className="mx-auto w-full max-w-[1277px]">
        <div className="mb-8 flex justify-center">
          <div className="w-full max-w-[1108px] rounded-[11px] bg-[#022082] px-6 py-4 text-center [font-family:'Roboto',Helvetica] text-[24px] font-normal tracking-[0] text-white sm:text-[28px] md:text-[32px]">
            Apply Now
          </div>
        </div>
        <Card className="w-full border-0 bg-white shadow-none">
          <CardContent className="p-0">
            <form className="mx-auto flex w-full max-w-[1117px] flex-col gap-10">
              {textFieldData.slice(0, 2).map((field) => (
                <div key={field.id} className="space-y-[26px]">
                  <Label
                    htmlFor={field.id}
                    className="block [font-family:'Roboto',Helvetica] text-[20px] font-normal tracking-[0] text-black sm:text-[24px] lg:text-[28px]"
                  >
                    {field.label}
                  </Label>
                  <div className="relative">
                    <Input
                      id={field.id}
                      type={field.type}
                      defaultValue=""
                      placeholder={field.placeholder}
                      className="h-[69px] rounded-[11px] border-[#b3b3b3] bg-white px-[29px] [font-family:'Roboto',Helvetica] text-xl text-black placeholder:text-2xl placeholder:font-normal placeholder:tracking-[0] placeholder:text-[#b3b3b3] focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                  </div>
                </div>
              ))}

              <div className="space-y-[26px]">
                <Label
                  htmlFor="mobile"
                  className="block [font-family:'Roboto',Helvetica] text-[20px] font-normal tracking-[0] text-black sm:text-[24px] lg:text-[28px]"
                >
                  Mobile/WhatsApp Number*
                </Label>
                <div className="relative">
                  <img
                    className="pointer-events-none absolute left-[15px] top-1/2 h-[42px] w-[42px] -translate-y-1/2"
                    alt="Twemoji flag"
                    src="/figmaAssets/twemoji-flag-pakistan.svg"
                  />
                  <img
                    className="pointer-events-none absolute left-[55px] top-1/2 h-[41px] w-[37px] -translate-y-1/2"
                    alt="Material symbols"
                    src="/figmaAssets/material-symbols-light-arrow-left.svg"
                  />
                  <Input
                    id="mobile"
                    type="tel"
                    defaultValue=""
                    placeholder='"+92 3xx xxxxxxx"'
                    className="h-[77px] rounded-[11px] border-[#b3b3b3] bg-white pl-[89px] pr-[29px] [font-family:'Roboto',Helvetica] text-xl text-black placeholder:text-2xl placeholder:font-normal placeholder:tracking-[0] placeholder:text-[#b3b3b3] focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                </div>
              </div>
              {textFieldData.slice(3).map((field) => (
                <div key={field.id} className="space-y-[18px]">
                  <Label
                    htmlFor={field.id}
                    className="block [font-family:'Roboto',Helvetica] text-[20px] font-normal tracking-[0] text-black sm:text-[24px] lg:text-[28px]"
                  >
                    {field.label}
                  </Label>
                  <div className="relative">
                    <Input
                      id={field.id}
                      type={field.type}
                      defaultValue=""
                      placeholder={field.placeholder}
                      className="h-[69px] rounded-[11px] border-[#b3b3b3] bg-white px-[29px] [font-family:'Roboto',Helvetica] text-xl text-black placeholder:text-2xl placeholder:font-normal placeholder:tracking-[0] placeholder:text-[#b3b3b3] focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                  </div>
                  {field.description ? (
                    <p className="[font-family:'Roboto',Helvetica] text-2xl font-normal tracking-[0] text-[#b3b3b3]">
                      {field.description}
                    </p>
                  ) : null}
                </div>
              ))}

              <fieldset className="space-y-4">
                <legend className="[font-family:'Roboto',Helvetica] text-[20px] font-normal tracking-[0] text-black sm:text-[24px] lg:text-[28px]">
                  Preferred Learning Mode*
                </legend>
                <RadioGroup
                  value={learningMode}
                  onValueChange={setLearningMode}
                  className="flex flex-col gap-4"
                >
                  {learningModes.map((mode) => (
                    <div key={mode.id} className="flex items-start gap-3">
                      <RadioGroupItem
                        value={mode.id}
                        id={mode.id}
                        className="mt-1 h-[29px] w-[29px] border-2 border-[#b3b3b3] text-black"
                      />
                      <Label
                        htmlFor={mode.id}
                        className="cursor-pointer [font-family:'Roboto',Helvetica] text-[20px] font-normal tracking-[0] text-black sm:text-[24px] lg:text-[28px]"
                      >
                        {mode.detail ? (
                          <>
                            <span>{mode.label} </span>
                            <span className="font-medium">{mode.detail}</span>
                          </>
                        ) : (
                          mode.label
                        )}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </fieldset>
              <div className="space-y-4">
                <Label
                  htmlFor="workflow-idea"
                  className="block [font-family:'Roboto',Helvetica] text-[20px] font-normal tracking-[0] text-black sm:text-[24px] lg:text-[28px]"
                >
                  Workflow Idea*
                </Label>
                <Textarea
                  id="workflow-idea"
                  defaultValue=""
                  placeholder={`"Describe one specific business task you want to automate (e.g., 'I want to automate the screening of resumes in HR')."`}
                  className="min-h-[211px] rounded-[11px] border-[#b3b3b3] px-[29px] py-5 [font-family:'Roboto',Helvetica] text-xl text-black placeholder:text-2xl placeholder:font-normal placeholder:tracking-[0] placeholder:text-[#b3b3b3] focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>
              <fieldset className="space-y-4">
                <legend className="[font-family:'Roboto',Helvetica] text-[20px] font-normal tracking-[0] text-black sm:text-[24px] lg:text-[28px]">
                  Freelance Interest*
                </legend>
                <p className="[font-family:'Roboto',Helvetica] text-[20px] font-normal tracking-[0] text-black sm:text-[24px] lg:text-[28px]">
                  "Are you interested in learning how to sell these AI solutions
                  to clients?"
                </p>
                <RadioGroup
                  value={freelanceInterest}
                  onValueChange={setFreelanceInterest}
                  className="flex flex-wrap gap-10 sm:gap-16"
                >
                  {freelanceInterestOptions.map((option) => (
                    <div key={option.id} className="flex items-center gap-3">
                      <RadioGroupItem
                        value={option.id}
                        id={`freelance-${option.id}`}
                        className="h-[29px] w-[29px] border-2 border-[#b3b3b3] text-black"
                      />
                      <Label
                        htmlFor={`freelance-${option.id}`}
                        className="cursor-pointer [font-family:'Roboto',Helvetica] text-[20px] font-normal tracking-[0] text-black sm:text-[24px] lg:text-[28px]"
                      >
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </fieldset>
              <Button
                type="submit"
                className="h-auto w-full rounded-[11px] bg-[#022082] py-4 [font-family:'Roboto',Helvetica] text-[24px] font-normal tracking-[0] text-white hover:bg-[#022082]/95 sm:text-[28px] lg:text-[32px]"
              >
                Apply Now
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
