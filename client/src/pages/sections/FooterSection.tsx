import { Card, CardContent } from "@/components/ui/card";

const footerMeta = "© 2024 Automation With Agentic AI. Islamabad, Pakistan.";

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="relative w-full border-t border-[#1212120d] bg-[#f2f2f2]">
      <Card className="w-full rounded-none border-0 bg-transparent shadow-none">
        <CardContent className="mx-auto flex min-h-[115px] w-full max-w-[1440px] flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="flex min-w-0 flex-1 items-center">
            <h2 className="[font-family:'Space_Grotesk',Helvetica] text-xl font-bold leading-7 tracking-[-0.50px] text-[#121212]">
              Agentic AI
            </h2>
          </div>
          <p className="flex-1 text-left [font-family:'Inter',Helvetica] text-xs font-normal leading-4 tracking-[0] text-[#12121266] sm:text-center">
            {footerMeta}
          </p>
          <div className="flex flex-1 justify-start sm:justify-end">
            <img
              className="h-auto max-w-full"
              alt="Container"
              src="/figmaAssets/container-6.svg"
            />
          </div>
        </CardContent>
      </Card>
    </footer>
  );
};
