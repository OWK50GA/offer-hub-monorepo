import PlatformStats, { type PlatformStatsData } from "@/components/admin/analytics/PlatformStats";
import TrendChart, { type TrendDataPoint } from "@/components/admin/analytics/TrendChart";

// Mock data — replace with real API calls when the admin analytics API is ready
const statsData: PlatformStatsData = {
  totalUsers: "24,812",
  activeUsers: "9,340",
  newUsers: "1,204",
  totalOrders: "18,560",
  transactionVolume: "$4.2M",
  revenue: "$312,400",
  userGrowth: "12.4%",
  orderGrowth: "8.7%",
  revenueGrowth: "15.2%",
  volumeGrowth: "10.1%",
  userGrowthPositive: true,
  orderGrowthPositive: true,
  revenueGrowthPositive: true,
  volumeGrowthPositive: true,
  // KPI goals
  totalUsersGoalPct: 83,
  activeUsersGoalPct: 62,
  newUsersGoalPct: 48,
  totalOrdersGoalPct: 74,
  revenueGoalPct: 91,
  transactionVolumeGoalPct: 70,
  totalUsersGoalLabel: "30,000 users",
  activeUsersGoalLabel: "15,000 active",
  newUsersGoalLabel: "2,500 new",
  totalOrdersGoalLabel: "25,000 orders",
  revenueGoalLabel: "$350,000",
  transactionVolumeGoalLabel: "$6M volume",
};

const trendData: TrendDataPoint[] = [
  { label: "Jan", users: 18200, orders: 12400, revenue: 210000 },
  { label: "Feb", users: 19500, orders: 13800, revenue: 228000 },
  { label: "Mar", users: 20100, orders: 14200, revenue: 241000 },
  { label: "Apr", users: 21400, orders: 15600, revenue: 259000 },
  { label: "May", users: 22800, orders: 16900, revenue: 278000 },
  { label: "Jun", users: 24812, orders: 18560, revenue: 312400 },
];

export default function AdminAnalyticsPage() {
  return (
    <main className="min-h-screen bg-background px-6 py-10 lg:px-12">
      <div className="mx-auto max-w-7xl space-y-10">
        {/* Header */}
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.4em] text-primary mb-2">
            Admin
          </p>
          <h1 className="text-4xl font-black tracking-tight text-text-primary">
            Analytics Dashboard
          </h1>
          <p className="mt-2 text-base font-light text-text-secondary">
            Platform-wide metrics and insights.
          </p>
        </div>

        {/* KPI stats grid */}
        <PlatformStats data={statsData} />

        {/* Trend chart with CSV export */}
        <TrendChart data={trendData} />
      </div>
    </main>
  );
}
