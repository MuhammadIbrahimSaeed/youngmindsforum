import { Card, CardContent } from "@/components/ui/card";

const workflowTools = [
  {
    name: "n8n",
    iconSrc: "/figmaAssets/container-5.svg",
    textWidth: "w-[37.92px]",
    iconClassName: "",
  },
  {
    name: "ChatGPT",
    iconSrc: "/figmaAssets/container-8.svg",
    textWidth: "w-[87.5px]",
    iconClassName: "",
  },
  {
    name: "Make",
    iconSrc: "/figmaAssets/container-3.svg",
    textWidth: "w-[53.31px]",
    iconClassName: "",
  },
  {
    name: "Python",
    iconSrc: "/figmaAssets/container-9.svg",
    textWidth: "w-[74px]",
    iconClassName: "ml-[-1.00px]",
  },
  {
    name: "Javascript",
    iconSrc: "/figmaAssets/container-4.svg",
    textWidth: "w-[105px]",
    iconClassName: "",
  },
  {
    name: "Upwork",
    iconSrc: "/figmaAssets/container-7.svg",
    textWidth: "w-[81px]",
    iconClassName: "",
  },
  {
    name: "Google Workspace 365",
    iconSrc: "/figmaAssets/container-1.svg",
    textWidth: "w-[230px]",
    iconClassName: "",
  },
  {
    name: "Microsoft 365",
    iconSrc: "/figmaAssets/container-2.svg",
    textWidth: "w-[143px]",
    iconClassName: "",
  },
];

export const HeroSection = (): JSX.Element => {
  return (
    <section className="w-full border-y border-[#1212120d] bg-white">
      <Card className="h-auto w-full rounded-none border-0 bg-transparent shadow-none">
        <CardContent className="flex min-h-[142px] flex-col items-center justify-center gap-5 px-4 py-6 sm:px-6 lg:px-8">
          <header className="flex items-center justify-center">
            <p className="w-[247px] text-center [font-family:'Inter',Helvetica] text-sm font-normal leading-5 tracking-[1.40px] text-[#757575]">
              POWERING WORKFLOWS WITH
            </p>
          </header>
          <nav aria-label="Workflow tools" className="w-full overflow-x-auto">
            <ul className="mx-auto flex w-max min-w-full items-center justify-center gap-7 whitespace-nowrap">
              {workflowTools.map((tool) => (
                <li key={tool.name} className="flex items-center gap-2">
                  <img
                    className={tool.iconClassName}
                    alt={tool.name}
                    src={tool.iconSrc}
                  />
                  <span
                    className={`mt-[-1.00px] flex h-7 items-center ${tool.textWidth} [font-family:'Inter',Helvetica] text-xl font-bold leading-7 tracking-[0] text-[#12121299]`}
                  >
                    {tool.name}
                  </span>
                </li>
              ))}
            </ul>
          </nav>
        </CardContent>
      </Card>
    </section>
  );
};
