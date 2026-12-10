import * as React from "react";
import type { DateRange } from "react-day-picker";
import { Calendar } from "@konvotech/sutlac/components/calendar";
import { Card, CardContent } from "@konvotech/sutlac/components/card";
import { Row } from "./row.js";

function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function CalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(() => new Date());
  const [range, setRange] = React.useState<DateRange | undefined>(() => {
    const today = new Date();
    return { from: today, to: addDays(today, 4) };
  });

  return (
    <Row className="items-start gap-6">
      <Card className="w-fit p-0">
        <CardContent className="p-0">
          <Calendar mode="single" selected={date} onSelect={setDate} />
        </CardContent>
      </Card>
      <Card className="w-fit p-0">
        <CardContent className="p-0">
          <Calendar
            mode="range"
            selected={range}
            onSelect={setRange}
            captionLayout="dropdown"
            showWeekNumber
          />
        </CardContent>
      </Card>
    </Row>
  );
}
