"use client";

import { useEffect, useState } from "react";

type LiveInsights = {
  campaign_id: string;
  impressions: number;
  clicks: number;
  conversions: number;
  spend: number;
  ctr: number;
  cpc: number;
  conversion_rate: number;
  timestamp: string;
};

export default function CampaignLiveInsights({ id }: { id: string }) {
  const [data, setData] = useState<LiveInsights | null>(null);

  useEffect(() => {
    const eventSource = new EventSource(
      `https://mixo-fe-backend-task.vercel.app/campaigns/${id}/insights/stream`
    );

    eventSource.onmessage = (event) => {
      const parsed = JSON.parse(event.data);
      setData(parsed);
    };

    eventSource.onerror = () => {
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  }, [id]);

  if (!data) {
    return <p className="text-gray-500">Connecting to live data…</p>;
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Metric label="Live Impressions" value={data.impressions} />
      <Metric label="Live Clicks" value={data.clicks} />
      <Metric label="Live Spend" value={`₹${data.spend}`} />
      <Metric label="Live CTR" value={`${data.ctr}%`} />
      <Metric label="Live CPC" value={`₹${data.cpc}`} />
      <Metric
        label="Live Conversion Rate"
        value={`${data.conversion_rate}%`}
      />
      <Metric label="Live Conversions" value={data.conversions} />
    </div>
  );
}

function Metric({ label, value }: { label: string; value: any }) {
  return (
    <div className="bg-white shadow rounded p-4">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-xl font-semibold">{value}</p>
    </div>
  );
}
