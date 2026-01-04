const BASE_URL = "https://mixo-fe-backend-task.vercel.app";


// GET /campaigns

export const getCampaigns = async () => {
  const res = await fetch(`${BASE_URL}/campaigns`, {
    cache: "no-store",
  });

  const json = await res.json();
  return json.campaigns;
};


// GET /campaigns/{id}

export const getCampaignById = async (id: string) => {
  const res = await fetch(`${BASE_URL}/campaigns/${id}`, {
    cache: "no-store", 
  });
  if (!res.ok) {
    return null;
  }

  const json = await res.json();
  return json.campaign;
};


// GET /campaigns/insights

export const getCampaignInsights = async () => {
  const res = await fetch(`${BASE_URL}/campaigns/insights`, {
    cache: "no-store",
  });

  const json = await res.json();
  return json.insights;
};


// GET /campaigns/{id}/insights
export const getCampaignInsightsById = async (id: string) => {
  const res = await fetch(
    `${BASE_URL}/campaigns/${id}/insights`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    return null;
  }

  const json = await res.json();
  return json.insights;
};
