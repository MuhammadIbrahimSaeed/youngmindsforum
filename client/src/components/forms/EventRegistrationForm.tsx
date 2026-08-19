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
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import type { Event } from "@shared/schema";

const schema = z.object({
  eventName: z.string().min(1, "Please select an event"),
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Please enter a valid email"),
  whatsapp: z.string().min(10, "WhatsApp number is required"),
  role: z.string().min(2, "Your role is required"),
  city: z.string().min(2, "City is required"),
  referralSource: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const inputCls = "h-12 rounded-xl border border-[#1212121a] bg-white px-4 [font-family:'Lato',Helvetica] text-sm text-[#121212] placeholder:text-[#12121240] focus-visible:ring-1 focus-visible:ring-[#022082] focus-visible:ring-offset-0";
const labelCls = "[font-family:'Lato',Helvetica] text-sm font-medium text-[#121212]";

interface EventRegistrationFormProps {
  defaultEvent?: string;
}

export const EventRegistrationForm = ({ defaultEvent }: EventRegistrationFormProps): JSX.Element => {
  const { data: allEvents = [] } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      eventName: defaultEvent ?? "",
      fullName: "", email: "", whatsapp: "", role: "", city: "", referralSource: "",
    },
  });

  const mutation = useMutation({
    mutationFn: (data: FormData) =>
      apiRequest("POST", "/api/submissions", { type: "event_registration", data }),
    retry: (failureCount, error: Error) =>
      failureCount < 1 && !error?.message?.startsWith("429"),
  });

  const onSubmit = (data: FormData) => mutation.mutate(data);

  const upcomingEvents = allEvents.filter(e => e.status === "upcoming");

  if (mutation.isSuccess) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl bg-[#6de0c7]/20 p-10 text-center" data-testid="form-success-event-registration">
        <CheckCircle className="h-12 w-12 text-[#022082]" />
        <h3 className="[font-family:'Lato',Helvetica] text-xl font-medium text-[#121212]">Registered!</h3>
        <p className="[font-family:'Lato',Helvetica] text-sm text-[#12121299]">You're registered. We'll send confirmation details to your email and WhatsApp.</p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <FormField control={form.control} name="eventName" render={({ field }) => (
          <FormItem>
            <FormLabel className={labelCls}>Event *</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger className={`${inputCls} w-full`} data-testid="select-event-name">
                  <SelectValue placeholder="Select an event" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {upcomingEvents.length > 0 ? (
                  upcomingEvents.map(e => (
                    <SelectItem key={e.id} value={e.name}>{e.name}</SelectItem>
                  ))
                ) : (
                  <SelectItem value="general">General Registration</SelectItem>
                )}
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
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField control={form.control} name="whatsapp" render={({ field }) => (
            <FormItem>
              <FormLabel className={labelCls}>WhatsApp *</FormLabel>
              <FormControl><Input placeholder="+92 3xx xxxxxxx" className={inputCls} data-testid="input-whatsapp" {...field} /></FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )} />
          <FormField control={form.control} name="role" render={({ field }) => (
            <FormItem>
              <FormLabel className={labelCls}>Your Role *</FormLabel>
              <FormControl><Input placeholder="e.g. Student / Developer / Founder" className={inputCls} data-testid="input-role" {...field} /></FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField control={form.control} name="city" render={({ field }) => (
            <FormItem>
              <FormLabel className={labelCls}>City *</FormLabel>
              <FormControl><Input placeholder="e.g. Islamabad" className={inputCls} data-testid="input-city" {...field} /></FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )} />
          <FormField control={form.control} name="referralSource" render={({ field }) => (
            <FormItem>
              <FormLabel className={labelCls}>How did you hear about this event?</FormLabel>
              <FormControl><Input placeholder="e.g. WhatsApp, LinkedIn, Friend" className={inputCls} data-testid="input-referral" {...field} /></FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )} />
        </div>
        {mutation.isError && (
          <div className="flex flex-col gap-2" data-testid="error-submit-event-registration">
            <p className="text-xs text-red-500">
              {mutation.error?.message?.startsWith("429")
                ? "Too many submissions from your connection. Please wait an hour before trying again."
                : "Something went wrong. Your information is still in the form — please try again."}
            </p>
            {!mutation.error?.message?.startsWith("429") && (
              <button
                type="button"
                data-testid="button-retry-event-registration"
                onClick={() => mutation.mutate(mutation.variables!)}
                className="self-start text-xs font-medium text-[#022082] underline underline-offset-2 hover:opacity-70"
              >
                Try again
              </button>
            )}
          </div>
        )}
        <Button type="submit" disabled={mutation.isPending} data-testid="button-submit-event-registration" className="h-auto w-full rounded-full bg-[#022082] py-3.5 [font-family:'Lato',Helvetica] text-base font-medium text-white hover:bg-[#022082]/90">
          {mutation.isPending ? "Registering..." : "Register for Event"}
        </Button>
      </form>
    </Form>
  );
};
