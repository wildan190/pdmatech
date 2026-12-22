'use client';

import { useEffect, useState } from 'react';
import { getSummaryStats, getLeadAnalytics } from './actions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Newspaper, FileText, Mail, Users, BarChart3 } from 'lucide-react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

export default function DashboardPage() {
  const [stats, setStats] = useState<{
    news: number;
    articles: number;
    inquiries: number;
    applicants: number;
  } | null>(null);
  const [leadData, setLeadData] = useState<{
    total30d: number;
    dailyLeads: Array<{ day: string; leads: number }>;
    topIndustries: Array<{ name: string; count: number }>;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const [s, leads] = await Promise.all([getSummaryStats(), getLeadAnalytics()]);
      setStats(s);
      setLeadData(leads);
      setLoading(false);
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-muted-foreground font-medium">Loading real-time metrics...</p>
        </div>
      </div>
    );
  }

  const internalStats = [
    { label: 'Total News', value: stats?.news || 0, icon: <Newspaper className="w-5 h-5" />, color: 'bg-blue-500' },
    { label: 'Total Articles', value: stats?.articles || 0, icon: <FileText className="w-5 h-5" />, color: 'bg-purple-500' },
    { label: 'Total Leads', value: stats?.inquiries || 0, icon: <Mail className="w-5 h-5" />, color: 'bg-green-500' },
    { label: 'Job Applicants', value: stats?.applicants || 0, icon: <Users className="w-5 h-5" />, color: 'bg-orange-500' },
  ];

  return (
    <div className="space-y-8 pb-10">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-headline font-bold">Dashboard Overview</h2>
          <p className="text-muted-foreground">Live operational metrics and lead inquiries from your database.</p>
        </div>
      </div>

      {/* Internal Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {internalStats.map((item) => (
          <Card key={item.label} className="border-0 shadow-sm overflow-hidden group hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{item.label}</p>
                  <h3 className="text-3xl font-bold mt-1">{item.value}</h3>
                </div>
                <div className={`${item.color} text-white p-3 rounded-xl shadow-lg shadow-primary/10 group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Real Lead Analytics from MongoDB */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-0 shadow-lg bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              Lead Inquiries (Last 30 Days)
            </CardTitle>
            <CardDescription>
              Real-time inquiry submissions stored in MongoDB ({leadData?.total30d ?? 0} leads in last 30 days)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={leadData?.dailyLeads || []}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted))" />
                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <YAxis allowDecimals={false} width={28} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="leads" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg">Top Lead Industries (30d)</CardTitle>
            <CardDescription>Based on actual contact form submissions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {leadData?.topIndustries && leadData.topIndustries.length > 0 ? (
              leadData.topIndustries.map((item) => (
                <div key={item.name} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 text-sm">
                  <span className="font-medium truncate pr-2">{item.name}</span>
                  <span className="font-bold text-primary">{item.count}</span>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground py-8 text-center">No inquiries recorded in the last 30 days.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
