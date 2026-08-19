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
  name: z.string().min(2, "Name is required"),
  organisation: z.string().min(2, "Organisation is required"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Phone number is required"),
  teamSize: z.string().min(1, "Please select a team size"),
  trainingInterest: z.string().min(1, "Please select a training type"),
  preferredTimeline: z.string().min(2, "Preferred timeline is required"),
  message: z.string().min(10, "Additional notes are required (minimum 10 characters)"),
});

type FormData = z.infer<typeof schema>;

const inputCls = "h-12 rounded-xl border border-[#1212121a] bg-white px-4 [font-family:'Lato',Helvetica] text-sm text-[#121212] placeholder:text-[#12121240] focus-visible:ring-1 focus-visible:ring-[#022082] focus-visible:ring-offset-0";
const labelCls = "[font-family:'Lato',Helvetica] text-sm font-medium text-[#121212]";

export const BookTrainingForm = (): JSX.Element => {
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", organisation: "", email: "", phone: "", teamSize: "", trainingInterest: "", preferredTimeline: "", message: "" },
  });

  const mutation = useMutation({
    mutationFn: (data: FormData) =>
      apiRequest("POST", "/api/submissions", { type: "book_training", data }),
    retry: (failureCount, error: Error) =>
      failureCount < 1 && !error?.message?.startsWith("429"),
  });

  const onSubmit = (data: FormData) => mutation.mutate(data);

  if (mutation.isSuccess) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl bg-[#6de0c7]/20 p-10 text-center" data-testid="form-success-book-training">
        <CheckCircle className="h-12 w-12 text-[#022082]" />
        <h3 className="[font-family:'Lato',Helvetica] text-xl font-medium text-[#121212]">Booking Request Received!</h3>
        <p className="[font-family:'Lato',Helvetica] text-sm text-[#12121299]">We'll review your training request and get in touch to discuss the details and schedule.</p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField control={form.control} name="name" render={({ field }) => (
            <FormItem>
              <FormLabel className={labelCls}>Your Name *</FormLabel>
              <FormControl><Input placeholder="e.g. Sara Ahmed" className={inputCls} data-testid="input-name" {...field} /></FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )} />
          <FormField control={form.control} name="organisation" render={({ field }) => (
            <FormItem>
              <FormLabel className={labelCls}>Organisation *</FormLabel>
              <FormControl><Input placeholder="e.g. NUST / ABC Corp" className={inputCls} data-testid="input-organisation" {...field} /></FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField control={form.control} name="email" render={({ field }) => (
            <FormItem>
              <FormLabel className={labelCls}>Email *</FormLabel>
              <FormControl><Input type="email" placeholder="you@organisation.com" className={inputCls} data-testid="input-email" {...field} /></FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )} />
          <FormField control={form.control} name="phone" render={({ field }) => (
            <FormItem>
              <FormLabel className={labelCls}>Phone *</FormLabel>
              <FormControl><Input placeholder="+92 3xx xxxxxxx" className={inputCls} data-testid="input-phone" {...field} /></FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField control={form.control} name="teamSize" render={({ field }) => (
            <FormItem>
              <FormLabel className={labelCls}>Team Size *</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className={`${inputCls} w-full`} data-testid="select-team-size">
                    <SelectValue placeholder="Select team size" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="1-10">1–10 people</SelectItem>
                  <SelectItem value="10-30">10–30 people</SelectItem>
                  <SelectItem value="30-100">30–100 people</SelectItem>
                  <SelectItem value="100+">100+ people</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage className="text-xs" />
            </FormItem>
          )} />
          <FormField control={form.control} name="trainingInterest" render={({ field }) => (
            <FormItem>
              <FormLabel className={labelCls}>Training Interest *</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className={`${inputCls} w-full`} data-testid="select-training-interest">
                    <SelectValue placeholder="Select training type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="ai-awareness">AI Awareness Session</SelectItem>
                  <SelectItem value="ai-tools">AI Tools Training</SelectItem>
                  <SelectItem value="ai-bootcamp">AI Bootcamp</SelectItem>
                  <SelectItem value="buildathon">Buildathon Execution</SelectItem>
                  <SelectItem value="innovation-program">University Innovation Program</SelectItem>
                  <SelectItem value="custom">Custom Program</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage className="text-xs" />
            </FormItem>
          )} />
        </div>
        <FormField control={form.control} name="preferredTimeline" render={({ field }) => (
          <FormItem>
            <FormLabel className={labelCls}>Preferred Timeline *</FormLabel>
            <FormControl><Input placeholder="e.g. Q3 2025 / ASAP / Within 2 months" className={inputCls} data-testid="input-timeline" {...field} /></FormControl>
            <FormMessage className="text-xs" />
          </FormItem>
        )} />
        <FormField control={form.control} name="message" render={({ field }) => (
          <FormItem>
            <FormLabel className={labelCls}>Additional Notes *</FormLabel>
            <FormControl>
              <Textarea placeholder="Share any specific requirements, goals, or context about your team..." className="min-h-[120px] rounded-xl border border-[#1212121a] bg-white px-4 py-3 [font-family:'Lato',Helvetica] text-sm text-[#121212] placeholder:text-[#12121240] focus-visible:ring-1 focus-visible:ring-[#022082] focus-visible:ring-offset-0 resize-none" data-testid="textarea-message" {...field} />
            </FormControl>
            <FormMessage className="text-xs" />
          </FormItem>
        )} />
        {mutation.isError && (
          <div className="flex flex-col gap-2" data-testid="error-submit-book-training">
            <p className="text-xs text-red-500">
              {mutation.error?.message?.startsWith("429")
                ? "Too many submissions from your connection. Please wait an hour before trying again."
                : "Something went wrong. Your information is still in the form — please try again."}
            </p>
            {!mutation.error?.message?.startsWith("429") && (
              <button
                type="button"
                data-testid="button-retry-book-training"
                onClick={() => mutation.mutate(mutation.variables!)}
                className="self-start text-xs font-medium text-[#022082] underline underline-offset-2 hover:opacity-70"
              >
                Try again
              </button>
            )}
          </div>
        )}
        <Button type="submit" disabled={mutation.isPending} data-testid="button-submit-book-training" className="h-auto w-full rounded-full bg-[#022082] py-3.5 [font-family:'Lato',Helvetica] text-base font-medium text-white hover:bg-[#022082]/90">
          {mutation.isPending ? "Submitting..." : "Submit Training Request"}
        </Button>
      </form>
    </Form>
  );
};
