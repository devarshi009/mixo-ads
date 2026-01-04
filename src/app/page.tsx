import { getCampaigns, getCampaignInsights } from "@/services/api";
import CampaignTable from "@/components/CampaignTable";

export default async function Dashboard() {
  const campaigns = await getCampaigns();
  const insights = await getCampaignInsights();

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Campaign Dashboard</h1>

      {/* TOP STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
         <StatCard
          title="Total Campaigns"
          value={insights.total_campaigns}
        />
        <StatCard
          title="Active Campaigns"
          value={insights.active_campaigns}
        />
        <StatCard
          title="Paused Campaigns"
          value={insights.paused_campaigns}
        />

        <StatCard
          title="Completed Campaigns"
          value={insights.completed_campaigns}
        />
        <StatCard
          title="Impressions"
          value={insights.total_impressions}
        />
        <StatCard
          title="Clicks"
          value={insights.total_clicks}
        />

        <StatCard
          title="Total Conversions"
          value={insights.total_conversions}
        />
        <StatCard
          title="Spend"
          value={`₹${insights.total_spend}`}
        />
        <StatCard
          title="Avg CTR"
          value={`${insights.avg_ctr}%`}
        />

        <StatCard
          title="Avg CPC"
          value={`${insights.avg_cpc}%`}
        />

        <StatCard
          title="Avg Conversion Rate"
          value={`${insights.avg_conversion_rate}%`}
        />
      </div>

      <CampaignTable campaigns={campaigns} />
    </div>
  );
}

function StatCard({
  title,
  value,
}: {
  title: string;
  value: string | number;
}) {
  return (
    <div className="bg-white shadow rounded p-4">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-xl font-semibold">
        {value ?? "--"}
      </p>
    </div>
  );
}

