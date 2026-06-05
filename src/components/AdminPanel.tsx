import * as React from 'react';
import { supabase, Contact, Appointment, Office } from '@/lib/supabase';
import { useLanguage } from './LanguageContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const DAYS = [
  { label: 'Sunday', value: 0 },
  { label: 'Monday', value: 1 },
  { label: 'Tuesday', value: 2 },
  { label: 'Wednesday', value: 3 },
  { label: 'Thursday', value: 4 },
  { label: 'Friday', value: 5 },
  { label: 'Saturday', value: 6 },
];

export const AdminPanel = () => {
  const { t } = useLanguage();
  const [offices, setOffices] = React.useState<Office[]>([]);
  const [appointments, setAppointments] = React.useState<Appointment[]>([]);
  const [loading, setLoading] = React.useState(true);

  const fetchData = async () => {
    setLoading(true);
    const [officesRes, appointmentsRes] = await Promise.all([
      supabase.from('offices').select('*'),
      supabase.from('appointments').select('*, contacts(*)').order('appointment_date', { ascending: false })
    ]);

    if (officesRes.data) setOffices(officesRes.data);
    if (appointmentsRes.data) setAppointments(appointmentsRes.data);
    setLoading(false);
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  const handleDayToggle = async (officeId: string, dayValue: number) => {
    const office = offices.find(o => o.id === officeId);
    if (!office) return;

    let newDays = [...office.available_days];
    if (newDays.includes(dayValue)) {
      newDays = newDays.filter(d => d !== dayValue);
    } else {
      if (newDays.length >= 2) {
        toast.error("An office can only have a maximum of 2 available days.");
        return;
      }
      newDays.push(dayValue);
    }

    const { error } = await supabase
      .from('offices')
      .update({ available_days: newDays })
      .eq('id', officeId);

    if (error) {
      toast.error("Failed to update availability");
    } else {
      setOffices(offices.map(o => o.id === officeId ? { ...o, available_days: newDays } : o));
      toast.success("Availability updated");
    }
  };

  if (loading) return <div className="container mx-auto p-12 text-center">Loading admin panel...</div>;

  return (
    <div className="container mx-auto px-4 py-12 space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <Button variant="outline" onClick={fetchData}>Refresh Data</Button>
      </div>

      <Tabs defaultValue="availability" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="availability">Office Availability</TabsTrigger>
          <TabsTrigger value="bookings">Appointments & Contacts</TabsTrigger>
        </TabsList>

        <TabsContent value="availability" className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {offices.map((office) => (
              <Card key={office.id}>
                <CardHeader>
                  <CardTitle className="capitalize">{office.slug} Office</CardTitle>
                  <CardDescription>Select up to 2 fixed days for availability</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {DAYS.map((day) => (
                      <div key={day.value} className="flex items-center space-x-2">
                        <Checkbox 
                          id={`${office.id}-${day.value}`}
                          checked={office.available_days.includes(day.value)}
                          onCheckedChange={() => handleDayToggle(office.id, day.value)}
                        />
                        <label 
                          htmlFor={`${office.id}-${day.value}`}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          {day.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="bookings" className="pt-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Appointments</CardTitle>
              <CardDescription>Manage and view contact information and bookings</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Client Name</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Office</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {appointments.map((apt) => (
                    <TableRow key={apt.id}>
                      <TableCell className="font-medium">{apt.contacts?.name}</TableCell>
                      <TableCell>{apt.contacts?.phone}</TableCell>
                      <TableCell className="capitalize">{apt.office_slug}</TableCell>
                      <TableCell>{format(new Date(apt.appointment_date), 'PPP')}</TableCell>
                      <TableCell className="max-w-xs truncate">{apt.reason}</TableCell>
                      <TableCell>
                        <span className={cn(
                          "px-2 py-1 rounded-full text-xs font-semibold",
                          apt.status === 'confirmed' ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                        )}>
                          {apt.status}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                  {appointments.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                        No appointments found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
