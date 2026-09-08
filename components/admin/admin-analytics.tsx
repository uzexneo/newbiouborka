"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { BarChart3, Eye, Loader2, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { AnalyticsResponse } from "@/app/api/admin/analytics/route";

const PERIOD_OPTIONS = [
  { value: 7, label: "7 дней" },
  { value: 14, label: "14 дней" },
  { value: 30, label: "30 дней" },
  { value: 90, label: "90 дней" },
  { value: 365, label: "Всё время" },
];

function formatShortDate(date: string): string {
  const [, m, d] = date.split("-");
  return `${Number(d)}.${Number(m)}`;
}

function AnalyticsBarChart({ days }: { days: AnalyticsResponse["days"] }) {
  const max = useMemo(() => Math.max(1, ...days.map((d) => d.visits)), [days]);

  if (days.length === 0) return null;

  const width = 640;
  const height = 220;
  const paddingX = 8;
  const paddingTop = 16;
  const chartHeight = height - paddingTop;
  const barGap = 3;

  const slotWidth = (width - paddingX * 2) / days.length;
  const barWidth = Math.max(2, slotWidth - barGap);

  const labelStep = Math.max(1, Math.ceil(days.length / 10));

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full min-w-[480px]"
        role="img"
        aria-label="График динамики посещений по дням"
      >
        {[0.25, 0.5, 0.75].map((ratio) => {
          const y = paddingTop + chartHeight * ratio;
          return (
            <line
              key={ratio}
              x1={paddingX}
              x2={width - paddingX}
              y1={y}
              y2={y}
              className="stroke-border"
              strokeWidth={1}
            />
          );
        })}
        {days.map((day, i) => {
          const barHeight = (day.visits / max) * (chartHeight - 12);
          const x = paddingX + i * slotWidth + barGap / 2;
          const y = paddingTop + chartHeight - barHeight;
          const showLabel = i % labelStep === 0;
          return (
            <g key={day.date}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={Math.max(day.visits > 0 ? 2 : 0, barHeight)}
                rx={2}
                className="fill-primary"
              />
              {showLabel && (
                <text
                  x={x + barWidth / 2}
                  y={height - 6}
                  textAnchor="middle"
                  className="fill-muted-foreground text-[9px]"
                >
                  {formatShortDate(day.date)}
                </text>
              )}
              <title>{`${day.date}: ${day.visits} посещений, ${day.visitors} посетителей`}</title>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function AdminAnalytics() {
  const [days, setDays] = useState(30);
  const [data, setData] = useState<AnalyticsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async (period: number) => {
    try {
      const response = await fetch(`/api/admin/analytics?days=${period}`);
      if (!response.ok) throw new Error("load failed");
      const result = (await response.json()) as AnalyticsResponse;
      setData(result);
    } catch {
      toast.error("Не удалось загрузить аналитику");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    load(days);
  }, [days, load]);

  const handlePeriodChange = (value: string | null) => {
    if (value !== null) setDays(Number(value));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <BarChart3 className="h-4 w-4" />
          Посещаемость сайта в выбранном периоде
        </div>
        <Select value={String(days)} onValueChange={handlePeriodChange}>
          <SelectTrigger size="sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PERIOD_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={String(option.value)}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-3 py-16 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span className="text-sm">Загрузка аналитики...</span>
        </div>
      ) : data && data.totalVisits > 0 ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <CardContent className="flex items-center gap-4 pt-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Eye className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{data.totalVisits}</p>
                  <p className="text-sm text-muted-foreground">
                    Посещений за период
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center gap-4 pt-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{data.uniqueVisitors}</p>
                  <p className="text-sm text-muted-foreground">
                    Уникальных посетителей
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardContent className="pt-6">
              <h3 className="mb-4 text-sm font-semibold">
                Динамика посещений по дням
              </h3>
              <AnalyticsBarChart days={data.days} />
            </CardContent>
          </Card>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed py-16 text-center">
          <BarChart3 className="h-10 w-10 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            За выбранный период нет данных о посещениях.
          </p>
        </div>
      )}
    </div>
  );
}
