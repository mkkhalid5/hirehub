'use client';
import StatsGrid from '@/components/dashboard/StatsGrid';
import { useSession } from '@/lib/auth-client';
import {
  Briefcase,
  Persons,
  Thunderbolt,
  CircleCheck,
} from "@gravity-ui/icons";

const RecruiterDashboard = () => {
    const recruiterStats = [
        {
            label: "Total Job Posts",
            value: 48,
            icon: Briefcase,
        },
        {
            label: "Total Applicants",
            value: "1,284",
            icon: Persons,
        },
        {
            label: "Active Jobs",
            value: 18,
            icon: Thunderbolt,
        },
        {
            label: "Jobs Closed",
            value: 32,
            icon: CircleCheck,
        },
    ];

    const { data: session, isPending } = useSession();
    const user = session?.user;
    return (
        <div className=" shrink-0 border border-white/10 bg-black/80 p-6 min-h-screen">
            <h2 className='mb-4'>Welcome, {user?.name}!</h2>
            <StatsGrid stats={recruiterStats} />
        </div>
    );
};

export default RecruiterDashboard;