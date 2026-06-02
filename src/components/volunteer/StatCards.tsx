"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

type StatCardProps = {
  title: string;
  sub: string;
  icon: string;
  path: string;
};

const StatCard: React.FC<StatCardProps> = ({
  title,
  sub,
  icon,
  path,
}) => {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(path)}
      className="group flex cursor-pointer items-center gap-4 rounded-[20px] border border-gray-50 bg-white p-4 shadow-sm transition-all hover:shadow-md"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#F8F9FA] transition-colors group-hover:bg-white">
        <Image
          src={`/icons/${icon}`}
          alt={title}
          width={50}
          height={50}
          className="h-10 w-10 object-contain"
        />
      </div>

      <div>
        <h3 className="font-canela text-[24px] font-bold leading-tight text-[#010101]">
          {title}
        </h3>

        <p className="mt-0.5 whitespace-nowrap text-[14px] font-medium text-gray-400">
          {sub}
        </p>
      </div>
    </div>
  );
};

export default function StatCards() {
  const stats: StatCardProps[] = [
    {
      title: "Log Hours",
      sub: "Log New Hours",
      icon: "loghours2.png",
      path: "/volunteer/log-hours",
    },
    {
      title: "View My Hours",
      sub: "View Hours",
      icon: "hours2.png",
      path: "/volunteer/view-hours",
    },
    {
      title: "Schedule",
      sub: "Upcoming Shift",
      icon: "schedule2.png",
      path: "/volunteer/schedule",
    },
    {
      title: "My Profile",
      sub: "Manage Profile Info",
      icon: "profile2.png",
      path: "/volunteer/profile",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
}