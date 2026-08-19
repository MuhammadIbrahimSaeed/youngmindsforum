import { useState, useEffect } from "react";
import { useSearch } from "wouter";
import { GlobalHeader } from "@/components/GlobalHeader";
import { GlobalFooter } from "@/components/GlobalFooter";
import { SectionHeading } from "@/components/SectionHeading";
import { JoinCommunityForm } from "@/components/forms/JoinCommunityForm";
import { ProgramApplicationForm } from "@/components/forms/ProgramApplicationForm";
import { PartnerForm } from "@/components/forms/PartnerForm";
import { BookTrainingForm } from "@/components/forms/BookTrainingForm";
import { EventRegistrationForm } from "@/components/forms/EventRegistrationForm";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactInfo = [
  { label: "Email", value: "info@ymforum.org", href: "mailto:info@ymforum.org" },
  { label: "WhatsApp", value: "Contact us on WhatsApp", href: "#" },
  { label: "Location", value: "DHA-2, Islamabad, Pakistan", href: null },
  { label: "Social", value: "@YoungMindsForum", href: "#" },
];

type FormType = "Join Community" | "Apply for Program" | "Partner With Us" | "Book Training" | "Event Registration" | "General Contact";

const formTypes: FormType[] = [
  "Join Community",
  "Apply for Program",
  "Partner With Us",
  "Book Training",
  "Event Registration",
  "General Contact",
];

const typeParamMap: Record<string, FormType> = {
  community: "Join Community",
  program: "Apply for Program",
  partner: "Partner With Us",
  training: "Book Training",
  event: "Event Registration",
  general: "General Contact",
};

const generalSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  message: z.string().min(10, "Message is required (minimum 10 characters)"),
});
type GeneralFormData = z.infer<typeof generalSchema>;

const inputCls = "h-12 rounded-xl border border-[#1212121a] bg-white px-4 [font-family:'Lato',Helvetica] text-sm text-[#121212] placeholder:text-[#12121240] focus-visible:ring-1 focus-visible:ring-[#022082] focus-visible:ring-offset-0";
const labelCls = "[font-family:'Lato',Helvetica] text-sm font-medium text-[#121212]";

function GeneralContactForm(): JSX.Element {
  const [submitted, setSubmitted] = useState(false);
  const form = useForm<GeneralFormData>({
    resolver: zodResolver(generalSchema),
    defaultValues: { name: "", email: "", message: "" },
  });
  const onSubmit = (_data: GeneralFormData) => setSubmitted(true);

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl bg-[#6de0c7]/20 p-10 text-center" data-testid="form-success-general">
        <CheckCircle className="h-12 w-12 text-[#022082]" />
        <h3 className="[font-family:'Lato',Helvetica] text-xl font-medium text-[#121212]">Message Sent!</h3>
        <p className="[font-family:'Lato',Helvetica] text-sm text-[#12121299]">Thanks for reaching out. We'll get back to you within 48 hours.</p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <FormField control={form.control} name="name" render={({ field }) => (
          <FormItem>
            <FormLabel className={labelCls}>Your Name *</FormLabel>
            <FormControl><Input placeholder="e.g. Ahmed Shoaib" className={inputCls} data-testid="input-name" {...field} /></FormControl>
            <FormMessage className="text-xs" />
          </FormItem>
        )} />
        <FormField control={form.control} name="email" render={({ field }) => (
          <FormItem>
            <FormLabel className={labelCls}>Email *</FormLabel>
            <FormControl><Input type="email" placeholder="you@email.com" className={inputCls} data-testid="input-email" {...field} /></FormControl>
            <FormMessage className="text-xs" />
          </FormItem>
        )} />
        <FormField control={form.control} name="message" render={({ field }) => (
          <FormItem>
            <FormLabel className={labelCls}>Message *</FormLabel>
            <FormControl>
              <Textarea placeholder="How can we help you?" className="min-h-[140px] rounded-xl border border-[#1212121a] bg-white px-4 py-3 [font-family:'Lato',Helvetica] text-sm text-[#121212] placeholder:text-[#12121240] focus-visible:ring-1 focus-visible:ring-[#022082] focus-visible:ring-offset-0 resize-none" data-testid="textarea-message" {...field} />
            </FormControl>
            <FormMessage className="text-xs" />
          </FormItem>
        )} />
        <Button type="submit" data-testid="button-submit-general" className="h-auto w-full rounded-full bg-[#022082] py-3.5 [font-family:'Lato',Helvetica] text-base font-medium text-white hover:bg-[#022082]/90">
          Send Message
        </Button>
      </form>
    </Form>
  );
}

interface ActiveFormProps {
  type: FormType;
  defaultProgram?: string;
  defaultEvent?: string;
}

function ActiveForm({ type, defaultProgram, defaultEvent }: ActiveFormProps): JSX.Element {
  switch (type) {
    case "Join Community": return <JoinCommunityForm />;
    case "Apply for Program": return <ProgramApplicationForm defaultProgram={defaultProgram} />;
    case "Partner With Us": return <PartnerForm />;
    case "Book Training": return <BookTrainingForm />;
    case "Event Registration": return <EventRegistrationForm defaultEvent={defaultEvent} />;
    default: return <GeneralContactForm />;
  }
}

export default function Contact(): JSX.Element {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const typeParam = params.get("type") ?? "";
  const programParam = params.get("program") ?? undefined;
  const eventParam = params.get("event") ?? undefined;

  const initialFormType: FormType = typeParamMap[typeParam] ?? "General Contact";

  const [activeForm, setActiveForm] = useState<FormType>(initialFormType);
  const [activeProgram, setActiveProgram] = useState<string | undefined>(programParam);
  const [activeEvent, setActiveEvent] = useState<string | undefined>(eventParam);

  useEffect(() => {
    const p = new URLSearchParams(search);
    const t = p.get("type") ?? "";
    const mapped = typeParamMap[t] ?? "General Contact";
    setActiveForm(mapped);
    setActiveProgram(p.get("program") ?? undefined);
    setActiveEvent(p.get("event") ?? undefined);
  }, [search]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <GlobalHeader />
      <main id="main-content" className="flex-1">
        <section className="w-full bg-[#022082] px-6 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto w-full max-w-[960px] text-center">
            <p className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] text-[#6de0c7]">Contact</p>
            <h1 className="mt-4 [font-family:'Lato',Helvetica] text-5xl font-bold leading-tight tracking-[-2px] text-[#f2f2f2] sm:text-6xl">
              Get in Touch
            </h1>
            <p className="mx-auto mt-6 max-w-[520px] [font-family:'Lato',Helvetica] text-lg font-light leading-7 text-[#f2f2f299]">
              Whether you want to join the community, apply for a program, partner with us, or just say hello — we'd love to hear from you.
            </p>
          </div>
        </section>

        <section className="w-full bg-white px-6 py-16 sm:px-8 lg:py-24">
          <div className="mx-auto w-full max-w-[1100px]">
            <div className="grid gap-12 lg:grid-cols-[320px_1fr]">
              <div className="flex flex-col gap-8">
                <SectionHeading label="Contact Info" title="Reach Out" />
                <div className="flex flex-col gap-6">
                  {contactInfo.map((item) => (
                    <div key={item.label} className="flex flex-col gap-1">
                      <p className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] text-[#022082]">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="[font-family:'Lato',Helvetica] text-base font-normal text-[#121212] hover:text-[#022082] transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="[font-family:'Lato',Helvetica] text-base font-normal text-[#12121299]">{item.value}</p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-[#1212120d] bg-[#f2f2f2] p-6">
                  <p className="[font-family:'Lato',Helvetica] text-sm font-medium text-[#121212]">I want to...</p>
                  <div className="mt-4 flex flex-col gap-2">
                    {formTypes.map((type) => (
                      <button
                        key={type}
                        data-testid={`button-form-type-${type.toLowerCase().replace(/\s+/g, "-")}`}
                        onClick={() => setActiveForm(type)}
                        className={`w-full rounded-xl px-4 py-2.5 text-left [font-family:'Lato',Helvetica] text-sm font-medium transition-colors ${
                          activeForm === type
                            ? "bg-[#022082] text-white"
                            : "bg-white text-[#121212] hover:bg-[#022082]/5 hover:text-[#022082]"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div>
                  <p className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] text-[#022082]">Form</p>
                  <h2 className="mt-2 [font-family:'Lato',Helvetica] text-3xl font-medium leading-tight tracking-[-0.8px] text-[#121212]">
                    {activeForm}
                  </h2>
                  {activeProgram && activeForm === "Apply for Program" && (
                    <p className="mt-1 [font-family:'Lato',Helvetica] text-sm text-[#12121266]">
                      Pre-selected: {decodeURIComponent(activeProgram)}
                    </p>
                  )}
                  {activeEvent && activeForm === "Event Registration" && (
                    <p className="mt-1 [font-family:'Lato',Helvetica] text-sm text-[#12121266]">
                      Pre-selected: {decodeURIComponent(activeEvent)}
                    </p>
                  )}
                </div>
                <div className="rounded-3xl border border-[#1212120d] bg-[#f2f2f2] p-8">
                  <ActiveForm
                    key={`${activeForm}-${activeProgram}-${activeEvent}`}
                    type={activeForm}
                    defaultProgram={activeProgram}
                    defaultEvent={activeEvent}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <GlobalFooter />
    </div>
  );
}
