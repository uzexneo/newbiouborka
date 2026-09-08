import { NextRequest, NextResponse } from "next/server";
import { isDatabaseAvailable } from "@/lib/db";
import { isAdminRequest } from "@/lib/admin-auth";
import { getAllVisits } from "@/lib/models";
import { mockVisits } from "@/lib/mock-data";

function unauthorized() {
  return NextResponse.json({ error: "Не авторизован" }, { status: 401 });
}

interface VisitLite {
  visitorId: string;
  date: string;
}

export interface AnalyticsDay {
  date: string;
  visits: number;
  visitors: number;
}

export interface AnalyticsResponse {
  totalVisits: number;
  uniqueVisitors: number;
  days: AnalyticsDay[];
}

function buildDateRange(days: number): string[] {
  const today = new Date().toISOString().split("T")[0];
  const start = new Date(today + "T00:00:00Z");
  start.setUTCDate(start.getUTCDate() - (days - 1));
  const dates: string[] = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(start.toISOString());
    d.setUTCDate(d.getUTCDate() + i);
    dates.push(d.toISOString().split("T")[0]);
  }
  return dates;
}

function aggregate(
  visits: VisitLite[],
  fromDate: string,
  toDate: string
): AnalyticsResponse {
  const inRange = visits.filter((v) => v.date >= fromDate && v.date <= toDate);

  const uniqueVisitors = new Set(inRange.map((v) => v.visitorId)).size;

  const byDay = new Map<string, { visits: number; visitors: Set<string> }>();
  const dates = buildDateRange(
    Math.max(
      1,
      Math.floor(
        (new Date(toDate + "T00:00:00Z").getTime() -
          new Date(fromDate + "T00:00:00Z").getTime()) /
          86_400_000
      ) + 1
    )
  );
  for (const date of dates) {
    byDay.set(date, { visits: 0, visitors: new Set() });
  }

  for (const v of inRange) {
    const entry = byDay.get(v.date);
    if (!entry) continue;
    entry.visits += 1;
    entry.visitors.add(v.visitorId);
  }

  const days: AnalyticsDay[] = dates.map((date) => {
    const entry = byDay.get(date)!;
    return {
      date,
      visits: entry.visits,
      visitors: entry.visitors.size,
    };
  });

  return {
    totalVisits: inRange.length,
    uniqueVisitors,
    days,
  };
}

export async function GET(request: NextRequest) {
  if (!isAdminRequest(request)) return unauthorized();

  const rawDays = new URL(request.url).searchParams.get("days");
  const days = Math.min(
    365,
    Math.max(1, Number.parseInt(rawDays ?? "30", 10) || 30)
  );

  try {
    const visits = (await isDatabaseAvailable())
      ? await getAllVisits()
      : mockVisits;

    const toDate = new Date().toISOString().split("T")[0];
    const start = new Date(toDate + "T00:00:00Z");
    start.setUTCDate(start.getUTCDate() - (days - 1));
    const fromDate = start.toISOString().split("T")[0];

    return NextResponse.json(aggregate(visits, fromDate, toDate));
  } catch (error) {
    console.error("Ошибка получения аналитики:", error);
    return NextResponse.json(
      { error: "Ошибка получения аналитики" },
      { status: 500 }
    );
  }
}
