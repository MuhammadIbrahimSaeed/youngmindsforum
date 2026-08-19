import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useQuery, useMutation } from "@tanstack/react-query";
import { CheckCircle } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import type { Program } from "@shared/schema";

const schema = z.object({
  programName: z.string().min(1, "Please select a program"),
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Please enter a valid email"),
  whatsapp: z.string().min(10, "WhatsApp number is required"),
  age: z.string().min(1, "Age is required"),
  city: z.string().min(2, "City is required"),
  educationOrProfession: z.string().min(2, "Education or profession is required"),
  skillLevel: z.enum(["beginner", "intermediate", "advanced"], {
    required_error: "Please select your skill level",
  }),
  motivation: z.string().min(20, "Please tell us your motivation (minimum 20 characters)"),
  paymentStatus: z.enum(["paid", "pending"], {
    required_error: "Please select payment status",
  }),
});

type FormData = z.infer<typeof schema>;

const inputCls = "h-12 rounded-xl border border-[#1212121a] bg-white px-4 [font-family:'Lato',Helvetica] text-sm text-[#121212] placeholder:text-[#12121240] focus-visible:ring-1 focus-visible:ring-[#022082] focus-visible:ring-offset-0";
const labelCls = "[font-family:'Lato',Helvetica] text-sm font-medium text-[#121212]";

interface ProgramApplicationFormProps {
  defaultProgram?: string;
}

export const ProgramApplicationForm = ({ defaultProgram }: ProgramApplicationFormProps): JSX.Element => {
  const { data: allPrograms = [] } = useQuery<Program[]>({
    queryKey: ["/api/programs"],
  });

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      programName: defaultProgram ?? "",
      fullName: "", email: "", whatsapp: "", age: "",
      city: "", educationOrProfession: "", motivation: "",
    },
  });

  const mutation = useMutation({
    mutationFn: (data: FormData) =>
      apiRequest("POST", "/api/submissions", { type: "program_application", data }),
    retry: (failureCount, error: Error) =>
      failureCount < 1 && !error?.message?.startsWith("429"),
  });

  const onSubmit = (data: FormData) => mutation.mutate(data);

  if (mutation.isSuccess) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl bg-[#6de0c7]/20 p-10 text-center" data-testid="form-success-program-application">
        <CheckCircle className="h-12 w-12 text-[#022082]" />
        <h3 className="[font-family:'Lato',Helvetica] text-xl font-medium text-[#121212]">Application Submitted!</h3>
        <p className="[font-family:'Lato',Helvetica] text-sm text-[#12121299]">We've received your program application. Our team will reach out with next steps soon.</p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <FormField control={form.control} name="programName" render={({ field }) => (
          <FormItem>
            <FormLabel className={labelCls}>Program *</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger className={`${inputCls} w-full`} data-testid="select-program-name">
                  <SelectValue placeholder="Select a program" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {allPrograms.filter(p => p.status !== "past").map(p => (
                  <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage className="text-xs" />
          </FormItem>
        )} />
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField control={form.control} name="fullName" render={({ field }) => (
            <FormItem>
              <FormLabel className={labelCls}>Full Name *</FormLabel>
              <FormControl><Input placeholder="e.g. Ahmed Shoaib" className={inputCls} data-testid="input-full-name" {...field} /></FormControl>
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
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          <FormField control={form.control} name="whatsapp" render={({ field }) => (
            <FormItem>
              <FormLabel className={labelCls}>WhatsApp *</FormLabel>
              <FormControl><Input placeholder="+92 3xx xxxxxxx" className={inputCls} data-testid="input-whatsapp" {...field} /></FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )} />
          <FormField control={form.control} name="age" render={({ field }) => (
            <FormItem>
              <FormLabel className={labelCls}>Age *</FormLabel>
              <FormControl><Input placeholder="e.g. 22" className={inputCls} data-testid="input-age" {...field} /></FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )} />
          <FormField control={form.control} name="city" render={({ field }) => (
            <FormItem>
              <FormLabel className={labelCls}>City *</FormLabel>
              <FormControl><Input placeholder="e.g. Islamabad" className={inputCls} data-testid="input-city" {...field} /></FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField control={form.control} name="educationOrProfession" render={({ field }) => (
            <FormItem>
              <FormLabel className={labelCls}>Education / Profession *</FormLabel>
              <FormControl><Input placeholder="e.g. BS Computer Science / Software Engineer" className={inputCls} data-testid="input-education" {...field} /></FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )} />
          <FormField control={form.control} name="skillLevel" render={({ field }) => (
            <FormItem>
              <FormLabel className={labelCls}>Skill Level *</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className={`${inputCls} w-full`} data-testid="select-skill-level">
                    <SelectValue placeholder="Select skill level" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage className="text-xs" />
            </FormItem>
          )} />
        </div>
        <FormField control={form.control} name="motivation" render={({ field }) => (
          <FormItem>
            <FormLabel className={labelCls}>Why do you want to join this program? *</FormLabel>
            <FormControl>
              <Textarea placeholder="Tell us about your goals and what you hope to learn or build..." className="min-h-[120px] rounded-xl border border-[#1212121a] bg-white px-4 py-3 [font-family:'Lato',Helvetica] text-sm text-[#121212] placeholder:text-[#12121240] focus-visible:ring-1 focus-visible:ring-[#022082] focus-visible:ring-offset-0 resize-none" data-testid="textarea-motivation" {...field} />
            </FormControl>
            <FormMessage className="text-xs" />
          </FormItem>
        )} />
        <FormField control={form.control} name="paymentStatus" render={({ field }) => (
          <FormItem>
            <FormLabel className={labelCls}>Payment Status *</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger className={`${inputCls} w-full`} data-testid="select-payment-status">
                  <SelectValue placeholder="Select payment status" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="paid">I have paid the fee</SelectItem>
                <SelectItem value="pending">I will pay after approval</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage className="text-xs" />
          </FormItem>
        )} />
        {mutation.isError && (
          <div className="flex flex-col gap-2" data-testid="error-submit-program-application">
            <p className="text-xs text-red-500">
              {mutation.error?.message?.startsWith("429")
                ? "Too many submissions from your connection. Please wait an hour before trying again."
                : "Something went wrong. Your information is still in the form — please try again."}
            </p>
            {!mutation.error?.message?.startsWith("429") && (
              <button
                type="button"
                data-testid="button-retry-program-application"
                onClick={() => mutation.mutate(mutation.variables!)}
                className="self-start text-xs font-medium text-[#022082] underline underline-offset-2 hover:opacity-70"
              >
                Try again
              </button>
            )}
          </div>
        )}
        <Button type="submit" disabled={mutation.isPending} data-testid="button-submit-program-application" className="h-auto w-full rounded-full bg-[#022082] py-3.5 [font-family:'Lato',Helvetica] text-base font-medium text-white hover:bg-[#022082]/90">
          {mutation.isPending ? "Submitting..." : "Submit Application"}
        </Button>
      </form>
    </Form>
  );
};
