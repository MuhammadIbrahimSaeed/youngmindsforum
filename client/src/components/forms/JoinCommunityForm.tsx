import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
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

const schema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Please enter a valid email"),
  whatsapp: z.string().min(10, "WhatsApp number is required"),
  city: z.string().min(2, "City is required"),
  currentRole: z.string().min(2, "Current role is required"),
  type: z.enum(["student", "freelancer", "professional", "founder", "other"], {
    required_error: "Please select your type",
  }),
  areasOfInterest: z.string().min(2, "Please mention at least one area"),
  whyJoin: z.string().min(20, "Please tell us a bit more (minimum 20 characters)"),
});

type FormData = z.infer<typeof schema>;

const inputCls = "h-12 rounded-xl border border-[#1212121a] bg-white px-4 [font-family:'Lato',Helvetica] text-sm text-[#121212] placeholder:text-[#12121240] focus-visible:ring-1 focus-visible:ring-[#022082] focus-visible:ring-offset-0";
const labelCls = "[font-family:'Lato',Helvetica] text-sm font-medium text-[#121212]";

export const JoinCommunityForm = (): JSX.Element => {
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "", email: "", whatsapp: "", city: "",
      currentRole: "", areasOfInterest: "", whyJoin: "",
    },
  });

  const mutation = useMutation({
    mutationFn: (data: FormData) =>
      apiRequest("POST", "/api/submissions", { type: "join_community", data }),
    retry: (failureCount, error: Error) =>
      failureCount < 1 && !error?.message?.startsWith("429"),
  });

  const onSubmit = (data: FormData) => mutation.mutate(data);

  if (mutation.isSuccess) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl bg-[#6de0c7]/20 p-10 text-center" data-testid="form-success-join-community">
        <CheckCircle className="h-12 w-12 text-[#022082]" />
        <h3 className="[font-family:'Lato',Helvetica] text-xl font-medium text-[#121212]">Application Submitted!</h3>
        <p className="[font-family:'Lato',Helvetica] text-sm text-[#12121299]">Thanks for applying to join YMF. We'll review your application and be in touch soon.</p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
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
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField control={form.control} name="whatsapp" render={({ field }) => (
            <FormItem>
              <FormLabel className={labelCls}>WhatsApp Number *</FormLabel>
              <FormControl><Input placeholder="+92 3xx xxxxxxx" className={inputCls} data-testid="input-whatsapp" {...field} /></FormControl>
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
          <FormField control={form.control} name="currentRole" render={({ field }) => (
            <FormItem>
              <FormLabel className={labelCls}>Current Role *</FormLabel>
              <FormControl><Input placeholder="e.g. CS Student / Freelancer / PM" className={inputCls} data-testid="input-current-role" {...field} /></FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )} />
          <FormField control={form.control} name="type" render={({ field }) => (
            <FormItem>
              <FormLabel className={labelCls}>I am a... *</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className={`${inputCls} w-full`} data-testid="select-type">
                    <SelectValue placeholder="Select your type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="student">Student</SelectItem>
                  <SelectItem value="freelancer">Freelancer</SelectItem>
                  <SelectItem value="professional">Working Professional</SelectItem>
                  <SelectItem value="founder">Founder</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage className="text-xs" />
            </FormItem>
          )} />
        </div>
        <FormField control={form.control} name="areasOfInterest" render={({ field }) => (
          <FormItem>
            <FormLabel className={labelCls}>Areas of Interest *</FormLabel>
            <FormControl><Input placeholder="e.g. AI, Entrepreneurship, Freelancing" className={inputCls} data-testid="input-areas-of-interest" {...field} /></FormControl>
            <FormMessage className="text-xs" />
          </FormItem>
        )} />
        <FormField control={form.control} name="whyJoin" render={({ field }) => (
          <FormItem>
            <FormLabel className={labelCls}>Why do you want to join YMF? *</FormLabel>
            <FormControl>
              <Textarea placeholder="Tell us a bit about yourself and why you want to join the community..." className="min-h-[120px] rounded-xl border border-[#1212121a] bg-white px-4 py-3 [font-family:'Lato',Helvetica] text-sm text-[#121212] placeholder:text-[#12121240] focus-visible:ring-1 focus-visible:ring-[#022082] focus-visible:ring-offset-0 resize-none" data-testid="textarea-why-join" {...field} />
            </FormControl>
            <FormMessage className="text-xs" />
          </FormItem>
        )} />
        {mutation.isError && (
          <div className="flex flex-col gap-2" data-testid="error-submit-join-community">
            <p className="text-xs text-red-500">
              {mutation.error?.message?.startsWith("429")
                ? "Too many submissions from your connection. Please wait an hour before trying again."
                : "Something went wrong. Your information is still in the form — please try again."}
            </p>
            {!mutation.error?.message?.startsWith("429") && (
              <button
                type="button"
                data-testid="button-retry-join-community"
                onClick={() => mutation.mutate(mutation.variables!)}
                className="self-start text-xs font-medium text-[#022082] underline underline-offset-2 hover:opacity-70"
              >
                Try again
              </button>
            )}
          </div>
        )}
        <Button type="submit" disabled={mutation.isPending} data-testid="button-submit-join-community" className="h-auto w-full rounded-full bg-[#022082] py-3.5 [font-family:'Lato',Helvetica] text-base font-medium text-white hover:bg-[#022082]/90">
          {mutation.isPending ? "Submitting..." : "Apply for Membership"}
        </Button>
      </form>
    </Form>
  );
};
