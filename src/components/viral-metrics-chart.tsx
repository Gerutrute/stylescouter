"use client";

import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from 'recharts';
import type { AnalysisResult } from '@/types';
import { useLanguage } from '@/contexts/language-context';
import type { Key } from '@/lib/locales/en';

interface ViralMetricsChartProps {
  data: AnalysisResult['viralMetrics'];
  color: string;
}

export function ViralMetricsChart({ data, color }: ViralMetricsChartProps) {
  const { t } = useLanguage();

  const chartData = Object.entries(data).map(([key, value]) => ({
    subject: key,
    value: value,
  }));
  
  const metricLabels: Key[] = [
    "metricTrendiness",
    "metricUniqueness",
    "metricQuality",
    "metricComposition",
    "metricWowFactor",
    "metricCohesion"
  ];

  const labeledChartData = chartData.map((item, index) => ({
    ...item,
    subject: t(metricLabels[index]) || item.subject,
  }));


  return (
    <div className="w-full h-64 md:h-80">
      <h3 className="text-center text-sm font-semibold uppercase tracking-widest text-primary mb-2">
        {t('viralMetrics')}
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={labeledChartData}>
          <defs>
            <radialGradient id="radar-fill">
              <stop offset="0%" stopColor={color} stopOpacity={0.5} />
              <stop offset="100%" stopColor={color} stopOpacity={0.1} />
            </radialGradient>
          </defs>
          <PolarGrid stroke="hsl(var(--primary) / 0.2)" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: 'hsl(var(--foreground))', fontSize: 12, fontFamily: 'var(--font-code)' }}
          />
          <Radar
            name="Metrics"
            dataKey="value"
            stroke={color}
            fill="url(#radar-fill)"
            fillOpacity={0.8}
            strokeWidth={2}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
