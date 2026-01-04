import Link from "next/link";

type Campaign = {
  id: string;
  name: string;
  status: string;
  budget: number;
  daily_budget: number;
  platforms: string[];
  created_at: string;
};

export default function CampaignTable({
  campaigns,
}: {
  campaigns: Campaign[];
}) {
  return (
    <div className="bg-white rounded-lg shadow overflow-x-auto">
      <table className="min-w-[900px] w-full text-sm border-collapse">
        {/* ================= HEAD ================= */}
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="p-3 text-left w-[28%]">Name</th>
            <th className="p-3 text-center w-[10%]">Status</th>
            <th className="p-3 text-center w-[12%]">Budget</th>
            <th className="p-3 text-center w-[12%]">Daily Budget</th>
            <th className="p-3 text-center w-[20%]">Platforms</th>
            <th className="p-3 text-center w-[18%]">Created At</th>
          </tr>
        </thead>

        {/* ================= BODY ================= */}
        <tbody>
          {campaigns.map((c) => (
            <tr
              key={c.id}
              className="border-t hover:bg-gray-50 transition"
            >
              {/* NAME */}
              <td className="p-3 text-left">
                <Link
                  href={`/campaign/${c.id}`}
                  className="text-blue-600 hover:underline font-medium"
                >
                  {c.name}
                </Link>
              </td>

              {/* STATUS */}
              <td className="p-3 text-center">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium
                  ${
                    c.status === "active" &&
                    "bg-green-100 text-green-700"
                  }
                  ${
                    c.status === "paused" &&
                    "bg-yellow-100 text-yellow-700"
                  }
                  ${
                    c.status === "completed" &&
                    "bg-gray-200 text-gray-700"
                  }`}
                >
                  {c.status}
                </span>
              </td>

              {/* BUDGET */}
              <td className="p-3 text-center font-medium">
                ₹{c.budget.toLocaleString()}
              </td>

              {/* DAILY */}
              <td className="p-3 text-center">
                ₹{c.daily_budget.toLocaleString()}
              </td>

              {/* PLATFORMS */}
              <td className="p-3 text-center">
                <div className="flex justify-center gap-1 flex-wrap">
                  {c.platforms.map((p) => (
                    <span
                      key={p}
                      className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </td>

              {/* DATE */}
              <td className="p-3 text-center text-gray-500">
                {new Date(c.created_at).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
