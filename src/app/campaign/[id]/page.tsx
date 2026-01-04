export const dynamic = "force-dynamic";
export const revalidate = 0;

import CampaignLiveInsights from "@/components/CampaignLiveInsights";
import {
  getCampaignById,
  getCampaignInsightsById,
} from "@/services/api";


type Campaign = {
  id: string;
  name: string;
  brand_id: string;
  status: string;
  budget: number;
  daily_budget: number;
  platforms: string[];
  created_at: string;
};

type CampaignInsights = {
  campaign_id: string;
  impressions: number;
  clicks: number;
  conversions: number;
  spend: number;
  ctr: number;
  cpc: number;
  conversion_rate: number;
};
export default async function CampaignDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const campaign = await getCampaignById(id);
  const insights = await getCampaignInsightsById(id);

  if (!campaign) {
    return (
      <div className="p-6">
        <h1 className="text-xl font-bold">Campaign details unavailable</h1>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-10">
      {/* Campaign Basic Info */}
      <section>
        <h1 className="text-2xl font-bold">{campaign.name}</h1>
        <p className="text-gray-500">Status: {campaign.status}</p>
      </section>

      {/* Snapshot Insights */}
      {insights && (
        <section>
          <h2 className="text-xl font-semibold mb-4">
            Snapshot Performance
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Metric label="Impressions" value={insights.impressions} />
            <Metric label="Clicks" value={insights.clicks} />
            <Metric label="Spend" value={`₹${insights.spend}`} />
            <Metric label="CTR" value={`${insights.ctr}%`} />
          </div>
        </section>
      )}

      {/* LIVE STREAMING INSIGHTS */}
      <section>
        <h2 className="text-xl font-semibold mb-4">
          Live Performance (Real-time)
        </h2>
        <CampaignLiveInsights id={id} />
      </section>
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