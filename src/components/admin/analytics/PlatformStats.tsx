"use client";

import { Users, ShoppingCart, DollarSign, TrendingUp } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  growth: string;
  positive: boolean;
  icon: React.ReactNode;
  goalProgress: number; // 0–100
  goalLabel: string;
}

function StatCard({ label, value, growth, positive, icon, goalProgress, goalLabel }: StatCardProps) {
  const clamped = Math.min(100, Math.max(0, goalProgress));
  const progressColor = clamped >= 100 ? "#16a34a" : clamped >= 60 ? "#149A9B" : "#d97706";

  return (
    <div className="rounded-2xl bg-background p-6 shadow-raised flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-text-secondary">{label}</span>
        <div className="w-9 h-9 rounded-xl bg-background shadow-raised-sm flex items-center justify-center text-primary">
          {icon}
        </div>
      </div>

      <p className="text-3xl font-black text-text-primary">{value}</p>

      <span className={`text-xs font-semibold ${positive ? "text-[#16a34a]" : "text-[#FF0000]"}`}>
        {positive ? "▲" : "▼"} {growth} vs last period
      </span>

      {/* KPI goal progress */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-text-secondary">
          <span>Goal: {goalLabel}</span>
          <span style={{ color: progressColor }} className="font-semibold">{clamped}%</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-background shadow-sunken-subtle overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: `${clamped}%`, background: progressColor }}
          />
        </div>
      </div>
    </div>
  );
}

export interface PlatformStatsData {
  totalUsers: string;
  activeUsers: string;
  newUsers: string;
  totalOrders: string;
  transactionVolume: string;
  revenue: string;
  userGrowth: string;
  orderGrowth: string;
  revenueGrowth: string;
  volumeGrowth: string;
  userGrowthPositive: boolean;
  orderGrowthPositive: boolean;
  revenueGrowthPositive: boolean;
  volumeGrowthPositive: boolean;
  // KPI goals (0–100 percent toward goal)
  totalUsersGoalPct: number;
  activeUsersGoalPct: number;
  newUsersGoalPct: number;
  totalOrdersGoalPct: number;
  transactionVolumeGoalPct: number;
  revenueGoalPct: number;
  // Goal labels (e.g. "30,000 users")
  totalUsersGoalLabel: string;
  activeUsersGoalLabel: string;
  newUsersGoalLabel: string;
  totalOrdersGoalLabel: string;
  transactionVolumeGoalLabel: string;
  revenueGoalLabel: string;
}

interface PlatformStatsProps {
  data: PlatformStatsData;
}

export default function PlatformStats({ data }: PlatformStatsProps) {
  const stats: StatCardProps[] = [
    {
      label: "Total Users",
      value: data.totalUsers,
      growth: data.userGrowth,
      positive: data.userGrowthPositive,
      icon: <Users size={18} />,
      goalProgress: data.totalUsersGoalPct,
      goalLabel: data.totalUsersGoalLabel,
    },
    {
      label: "Active Users",
      value: data.activeUsers,
      growth: data.userGrowth,
      positive: data.userGrowthPositive,
      icon: <TrendingUp size={18} />,
      goalProgress: data.activeUsersGoalPct,
      goalLabel: data.activeUsersGoalLabel,
    },
    {
      label: "New Users",
      value: data.newUsers,
      growth: data.userGrowth,
      positive: data.userGrowthPositive,
      icon: <Users size={18} />,
      goalProgress: data.newUsersGoalPct,
      goalLabel: data.newUsersGoalLabel,
    },
    {
      label: "Total Orders",
      value: data.totalOrders,
      growth: data.orderGrowth,
      positive: data.orderGrowthPositive,
      icon: <ShoppingCart size={18} />,
      goalProgress: data.totalOrdersGoalPct,
      goalLabel: data.totalOrdersGoalLabel,
    },
    {
      label: "Revenue",
      value: data.revenue,
      growth: data.revenueGrowth,
      positive: data.revenueGrowthPositive,
      icon: <DollarSign size={18} />,
      goalProgress: data.revenueGoalPct,
      goalLabel: data.revenueGoalLabel,
    },
    {
      label: "Transaction Volume",
      value: data.transactionVolume,
      growth: data.volumeGrowth,
      positive: data.volumeGrowthPositive,
      icon: <DollarSign size={18} />,
      goalProgress: data.transactionVolumeGoalPct,
      goalLabel: data.transactionVolumeGoalLabel,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}
