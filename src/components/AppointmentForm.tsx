import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useLanguage } from './LanguageContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from './ui/form';
import { toast } from 'sonner';
import { CalendarView } from './CalendarView';
import { supabase } from '@/lib/supabase';
import { format } from 'date-fns';
import React from 'react';

interface AppointmentFormProps {
  officeSlug: string;
}

const createSchema = (t: any) => z.object({
  name: z.string().min(2, { message: t.form.error }),
  phone: z.string().min(10, { message: t.form.error }),
  date: z.any().refine((val) => val instanceof Date, { message: t.form.error }),
  reason: z.string().min(5, { message: t.form.error }),
});

export const AppointmentForm = ({ officeSlug }: AppointmentFormProps) => {
  const { t } = useLanguage();
  const formSchema = createSchema(t);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      phone: '',
      reason: '',
      date: undefined as any
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const date = values.date as Date;
    setIsSubmitting(true);
    try {
      // 1. Create or Find Contact
      const { data: contactData, error: contactError } = await supabase
        .from('contacts')
        .insert({ name: values.name, phone: values.phone })
        .select()
        .single();

      if (contactError) throw contactError;

      // 2. Create Appointment
      const { error: aptError } = await supabase
        .from('appointments')
        .insert({
          contact_id: contactData.id,
          office_slug: officeSlug,
          appointment_date: format(date, 'yyyy-MM-dd'),
          reason: values.reason,
        });

      if (aptError) throw aptError;

      toast.success(t.form.success);
      form.reset({
        name: '',
        phone: '',
        reason: '',
        date: undefined as any
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to book appointment. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm">
      <h3 className="text-xl font-bold mb-6">{t.form.title}</h3>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t.form.name}</FormLabel>
                <FormControl>
                  <Input placeholder="John Doe / ዮሐንስ" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t.form.phone}</FormLabel>
                <FormControl>
                  <Input placeholder="+251 ..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>{t.form.date}</FormLabel>
                <FormControl>
                  <CalendarView 
                    officeSlug={officeSlug}
                    selectedDate={field.value}
                    onSelect={field.onChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="reason"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t.form.reason}</FormLabel>
                <FormControl>
                  <Textarea placeholder="..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Booking..." : t.form.submit}
          </Button>
        </form>
      </Form>
    </div>
  );
};
