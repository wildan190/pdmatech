'use server';

import clientPromise from '@/lib/mongodb';

const DATABASE_NAME = 'mpn_cms';

export async function getSummaryStats() {
  try {
    const client = await clientPromise;
    const db = client.db(DATABASE_NAME);

    const [newsCount, articlesCount, inquiriesCount, applicantsCount] = await Promise.all([
      db.collection('news').countDocuments(),
      db.collection('articles').countDocuments(),
      db.collection('inquiries').countDocuments(),
      db.collection('applications').countDocuments(),
    ]);

    return {
      news: newsCount,
      articles: articlesCount,
      inquiries: inquiriesCount,
      applicants: applicantsCount,
    };
  } catch (error) {
    console.error('Failed to fetch summary stats:', error);
    return { news: 0, articles: 0, inquiries: 0, applicants: 0 };
  }
}

export async function getLeadAnalytics() {
  try {
    const client = await clientPromise;
    const db = client.db(DATABASE_NAME);
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();

    const inquiries = await db
      .collection<{ createdAt?: string; industry?: string; serviceRequired?: string }>('inquiries')
      .find({ createdAt: { $gte: thirtyDaysAgo } }, { projection: { createdAt: 1, industry: 1, serviceRequired: 1 } })
      .toArray();

    const dailyMap = new Map<string, number>();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
      const key = d.toISOString().split('T')[0];
      dailyMap.set(key, 0);
    }

    const industryMap = new Map<string, number>();

    for (const item of inquiries) {
      if (item.createdAt) {
        const key = item.createdAt.split('T')[0];
        if (dailyMap.has(key)) {
          dailyMap.set(key, (dailyMap.get(key) || 0) + 1);
        }
      }
      const ind = item.industry || 'Unspecified';
      industryMap.set(ind, (industryMap.get(ind) || 0) + 1);
    }

    const dailyLeads = Array.from(dailyMap.entries()).map(([date, count]) => ({
      day: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      leads: count,
    }));

    const topIndustries = Array.from(industryMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    return {
      total30d: inquiries.length,
      dailyLeads,
      topIndustries,
    };
  } catch (error) {
    console.error('Failed to fetch lead analytics:', error);
    return { total30d: 0, dailyLeads: [], topIndustries: [] };
  }
}
