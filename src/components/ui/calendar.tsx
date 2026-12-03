"use client";

import * as React from "react";
import { DayPicker } from "react-day-picker";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-2 font-sans", className)}
      classNames={{
        months: "flex flex-col gap-4",
        month: "flex flex-col gap-3",
        month_caption: "flex justify-center pt-1 relative items-center h-8",
        caption_label: "text-sm font-semibold uppercase tracking-wide text-[#211d1f]",
        nav: "flex items-center gap-1",
        button_previous:
          "absolute left-1 top-1 inline-flex size-7 items-center justify-center border border-[#bdbdbd] bg-white text-[#211d1f] hover:bg-[#f4f2ee] cursor-pointer",
        button_next:
          "absolute right-1 top-1 inline-flex size-7 items-center justify-center border border-[#bdbdbd] bg-white text-[#211d1f] hover:bg-[#f4f2ee] cursor-pointer",
        month_grid: "w-full border-collapse",
        weekdays: "flex",
        weekday:
          "text-[#6e6b6c] w-9 font-semibold text-[11px] uppercase text-center py-1",
        week: "flex w-full mt-1",
        day: "relative p-0 text-center text-sm focus-within:relative focus-within:z-20",
        day_button:
          "inline-flex size-9 items-center justify-center text-sm font-medium text-[#211d1f] hover:bg-[#f4f2ee] cursor-pointer disabled:pointer-events-none disabled:opacity-30",
        selected:
          "[&>button]:bg-[#3f4b1f] [&>button]:text-white [&>button]:hover:bg-[#2f3915]",
        today: "[&>button]:border [&>button]:border-[#3f4b1f]",
        outside: "opacity-40",
        disabled: "opacity-30 pointer-events-none",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === "left" ? (
            <ChevronLeft className="size-4" />
          ) : (
            <ChevronRight className="size-4" />
          ),
      }}
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";

export { Calendar };
