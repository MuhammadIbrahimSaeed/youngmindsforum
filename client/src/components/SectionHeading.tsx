interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export const SectionHeading = ({
  label,
  title,
  subtitle,
  centered = false,
  light = false,
}: SectionHeadingProps): JSX.Element => {
  return (
    <div className={`flex flex-col gap-4 ${centered ? "items-center text-center" : "items-start"}`}>
      {label && (
        <p
          className={`[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] ${
            light ? "text-[#6de0c7]" : "text-[#022082]"
          }`}
        >
          {label}
        </p>
      )}
      <h2
        className={`font-display text-3xl font-semibold leading-tight tracking-[-1.2px] sm:text-4xl md:text-5xl ${
          light ? "text-[#f2f2f2]" : "text-[#121212]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`max-w-[560px] font-body text-lg font-normal leading-7 ${
            light ? "text-[#e7edf6]" : "text-[#4b5563]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
