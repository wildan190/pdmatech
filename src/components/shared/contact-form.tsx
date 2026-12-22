'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useEffect, useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { submitInquiry } from '@/app/cms/inquiries/actions';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle2, Loader2 } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters.',
  }),
  company: z.string().optional(),
  email: z.string().email({
    message: 'Please enter a valid business email address.',
  }),
  whatsapp: z.string().min(8, {
    message: 'Please enter a valid WhatsApp number.',
  }),
  industry: z.string().optional(),
  serviceRequired: z.string().optional(),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  message: z.string().min(10, {
    message: 'Please describe your project (at least 10 characters).',
  }),
  agreement: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the privacy policy.',
  }),
});

type ContactFormProps = {
  dictionary: any;
};

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

const ContactForm = ({ dictionary }: ContactFormProps) => {
  const [isPending, startTransition] = useTransition();
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [trafficSource, setTrafficSource] = useState<{
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
    referrer?: string;
    landingPage?: string;
  }>({});
  const { toast } = useToast();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    setTrafficSource({
      utmSource: params.get('utm_source') || undefined,
      utmMedium: params.get('utm_medium') || undefined,
      utmCampaign: params.get('utm_campaign') || undefined,
      referrer: document.referrer || undefined,
      landingPage: window.location.pathname,
    });
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: 'onBlur',
    defaultValues: {
      name: '',
      company: '',
      email: '',
      whatsapp: '',
      industry: '',
      serviceRequired: '',
      budget: '',
      timeline: '',
      message: '',
      agreement: false,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    startTransition(async () => {
      const result = await submitInquiry({
        name: values.name,
        email: values.email,
        whatsapp: values.whatsapp,
        company: values.company,
        industry: values.industry,
        serviceRequired: values.serviceRequired,
        budget: values.budget,
        timeline: values.timeline,
        message: values.message,
        source: trafficSource,
      });

      if (result.success) {
        setSubmittedId(result.id || 'confirmed');
        if (typeof window !== 'undefined') {
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            event: 'generate_lead',
            lead_industry: values.industry || 'unspecified',
            lead_service: values.serviceRequired || 'unspecified',
            lead_budget: values.budget || 'unspecified',
          });
        }
        toast({
          title: 'Inquiry Sent Successfully',
          description: 'Thank you. Our team has received your project brief and will respond shortly.',
        });
        form.reset();
      } else {
        toast({
          variant: 'destructive',
          title: 'Submission Failed',
          description: 'There was an error saving your inquiry. Please try again.',
        });
      }
    });
  }

  return (
    <Card className="max-w-3xl mx-auto bg-card/90 backdrop-blur-sm border shadow-lg">
      <CardContent className="pt-6">
        {submittedId && (
          <div
            role="status"
            aria-live="polite"
            className="mb-6 flex items-start gap-3 rounded-lg border border-primary/30 bg-primary/10 p-4 text-sm text-foreground"
          >
            <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Project inquiry received</p>
              <p className="text-muted-foreground mt-0.5">
                Our solutions team will review your requirements and reach out via WhatsApp or email.
              </p>
            </div>
          </div>
        )}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {dictionary.form.name} <span aria-hidden="true" className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        autoComplete="name"
                        placeholder={dictionary.form.namePlaceholder}
                        className="min-h-12 text-base"
                        {...field}
                        disabled={isPending}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="company"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{dictionary.form.company}</FormLabel>
                    <FormControl>
                      <Input
                        autoComplete="organization"
                        placeholder={dictionary.form.companyPlaceholder}
                        className="min-h-12 text-base"
                        {...field}
                        disabled={isPending}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {dictionary.form.email} <span aria-hidden="true" className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        placeholder={dictionary.form.emailPlaceholder}
                        className="min-h-12 text-base"
                        {...field}
                        disabled={isPending}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="whatsapp"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {dictionary.form.whatsapp} <span aria-hidden="true" className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder={dictionary.form.whatsappPlaceholder}
                        className="min-h-12 text-base"
                        {...field}
                        disabled={isPending}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="industry"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{dictionary.form.industry}</FormLabel>
                    <FormControl>
                      <select
                        value={field.value || ''}
                        onChange={(e) => field.onChange(e.target.value)}
                        className="w-full min-h-12 px-3 rounded-md border border-input bg-background text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        disabled={isPending}
                      >
                        <option value="">{dictionary.form.industryPlaceholder || 'Select an industry'}</option>
                        {(dictionary.form.industryOptions || [
                          'Construction',
                          'Travel & Tourism',
                          'Hospitality',
                          'Retail',
                          'Distribution & Logistics',
                          'Education',
                          'Other',
                        ]).map((option: string) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="serviceRequired"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{dictionary.form.serviceRequired || 'Service Required'}</FormLabel>
                    <FormControl>
                      <select
                        value={field.value || ''}
                        onChange={(e) => field.onChange(e.target.value)}
                        className="w-full min-h-12 px-3 rounded-md border border-input bg-background text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        disabled={isPending}
                      >
                        <option value="">{dictionary.form.servicePlaceholder || 'Select primary service'}</option>
                        {(dictionary.form.serviceOptions || [
                          'Website Development',
                          'Custom Software & Apps',
                          'Business Systems (ERP / CRM / POS)',
                          'ICT & IoT Solutions',
                          'Digital Consultation & Audit',
                        ]).map((option: string) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="budget"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{dictionary.form.budget || 'Estimated Budget (Optional)'}</FormLabel>
                    <FormControl>
                      <select
                        value={field.value || ''}
                        onChange={(e) => field.onChange(e.target.value)}
                        className="w-full min-h-12 px-3 rounded-md border border-input bg-background text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        disabled={isPending}
                      >
                        <option value="">{dictionary.form.budgetPlaceholder || 'Select budget range (optional)'}</option>
                        {(dictionary.form.budgetOptions || [
                          '< $2,000',
                          '$2,000 – $5,000',
                          '$5,000 – $15,000',
                          '> $15,000',
                          'To be discussed',
                        ]).map((option: string) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="timeline"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{dictionary.form.timeline || 'Expected Timeline (Optional)'}</FormLabel>
                    <FormControl>
                      <select
                        value={field.value || ''}
                        onChange={(e) => field.onChange(e.target.value)}
                        className="w-full min-h-12 px-3 rounded-md border border-input bg-background text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        disabled={isPending}
                      >
                        <option value="">{dictionary.form.timelinePlaceholder || 'Select timeline (optional)'}</option>
                        {(dictionary.form.timelineOptions || [
                          'Immediate (< 1 month)',
                          '1 – 3 months',
                          '3 – 6 months',
                          'Just exploring',
                        ]).map((option: string) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {dictionary.form.message} <span aria-hidden="true" className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={dictionary.form.messagePlaceholder}
                      rows={4}
                      className="text-base"
                      {...field}
                      disabled={isPending}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="agreement"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      disabled={isPending}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel
                      className="text-xs font-normal text-muted-foreground leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: dictionary.form.agreement }}
                    />
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />

            <Button type="submit" size="lg" className="w-full min-h-12 text-base font-semibold" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                dictionary.form.submit
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default ContactForm;
