import * as React from "react";
import { DayPicker } from "react-day-picker";
import { useLanguage } from "./LanguageContext";
import { supabase } from "@/lib/supabase";
import { format, isBefore, startOfToday, getDay } from "date-fns";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

interface CalendarViewProps {
  officeSlug: string;
  onSelect: (date: Date | undefined) => void;
  selectedDate: Date | undefined;
}

export const CalendarView = ({ officeSlug, onSelect, selectedDate }: CalendarViewProps) => {
  const { language } = useLanguage();
  const [availableDays, setAvailableDays] = React.useState<number[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchAvailability = async () => {
      const { data, error } = await supabase
        .from('offices')
        .select('available_days')
        .eq('slug', officeSlug)
        .single();

      if (data && !error) {
        setAvailableDays(data.available_days);
      }
      setLoading(false);
    };

    fetchAvailability();
  }, [officeSlug]);

  const isDayDisabled = (date: Date) => {
    // Disable past days
    if (isBefore(date, startOfToday())) return true;
    
    // Disable days not in availableDays (0=Sun, 1=Mon, ...)
    const dayOfWeek = getDay(date);
    return !availableDays.includes(dayOfWeek);
  };

  if (loading) return <div className="h-[300px] flex items-center justify-center">Loading calendar...</div>;

  return (
    <div className="p-3 border rounded-md bg-card">
      <DayPicker
        mode="single"
        selected={selectedDate}
        onSelect={onSelect}
        disabled={isDayDisabled}
        className="p-3"
        classNames={{
          months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
          month: "space-y-4",
          caption: "flex justify-center pt-1 relative items-center",
          caption_label: "text-sm font-medium",
          nav: "space-x-1 flex items-center",
          nav_button: cn(
            buttonVariants({ variant: "outline" }),
            "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
          ),
          nav_button_previous: "absolute left-1",
          nav_button_next: "absolute right-1",
          table: "w-full border-collapse space-y-1",
          head_row: "flex",
          head_cell: "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
          row: "flex w-full mt-2",
          cell: "h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
          day: cn(
            buttonVariants({ variant: "ghost" }),
            "h-9 w-9 p-0 font-normal aria-selected:opacity-100"
          ),
          day_range_end: "day-range-end",
          day_selected:
            "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
          day_today: "bg-accent text-accent-foreground",
          day_outside:
            "day-outside text-muted-foreground opacity-50 aria-selected:bg-accent/50 aria-selected:text-muted-foreground aria-selected:opacity-30",
          day_disabled: "text-muted-foreground opacity-50",
          day_range_middle:
            "aria-selected:bg-accent aria-selected:text-accent-foreground",
          day_hidden: "invisible",
        }}
      />
      <p className="mt-2 text-xs text-muted-foreground text-center">
        {availableDays.length > 0 
          ? `Available on: ${availableDays.map(d => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d]).join(', ')}`
          : 'No days available'}
      </p>
    </div>
  );
};
