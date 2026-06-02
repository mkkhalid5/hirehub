import Image from "next/image";
import React from "react";
import bannerImage from "../images/globe.png";


const stats = [
    { value: "50K", label: "Active Jobs" },
    { value: "12K", label: "Companies" },
    { value: "2M", label: "Job Seekers" },
    { value: "97%", label: "Satisfaction Rate" },
];

const trending = ["Product Designer", "AI Engineering", "Dev-ops Engineer"];

export default function HeroBanner() {
    return (
        <div>

            <section className="relative overflow-hidden bg-black text-white">

                {/* Background image */}
                <div className="absolute inset-0">
                    <Image
                        src={bannerImage}
                        alt="Hero banner background"
                        fill
                        className="h-full w-full object-cover"
                    />
                </div>

                {/* top dark overlay */}
                <div className="absolute inset-0 bg-black/65" />

                {/* content */}
                <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-10 sm:px-6 lg:px-8">
                    {/* top badge */}
                    <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs text-white/75 backdrop-blur-md">
                        <span className="text-orange-400">💼</span>
                        <span className="font-semibold text-white">50,000+</span>
                        <span>NEW JOBS THIS MONTH</span>
                    </div>

                    {/* heading */}
                    <div className="mx-auto mt-8 max-w-3xl text-center">
                        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                            Find Your Dream Job Today
                        </h1>

                        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
                            HireLoop connects top talent with world-class companies. Browse thousands
                            of curated opportunities and land your next role — faster.
                        </p>
                    </div>

                    {/* search bar */}
                    <div className="mx-auto mt-8 w-full max-w-3xl">
                        <form className="flex overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-md">
                            <div className="flex flex-1 items-center gap-3 px-4 py-4">
                                <svg
                                    className="h-5 w-5 text-white/60"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.8"
                                        d="M21 21l-4.35-4.35m1.35-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
                                    />
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Job title, skill or company"
                                    className="w-full bg-transparent text-sm outline-none placeholder:text-white/45"
                                />
                            </div>

                            <div className="hidden w-px bg-white/10 sm:block" />

                            <div className="flex flex-1 items-center gap-3 px-4 py-4">
                                <svg
                                    className="h-5 w-5 text-white/60"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.8"
                                        d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
                                    />
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.8"
                                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                    />
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Location or Remote"
                                    className="w-full bg-transparent text-sm outline-none placeholder:text-white/45"
                                />
                            </div>

                            <button
                                type="submit"
                                className="flex items-center justify-center bg-violet-500 px-5 text-white transition hover:bg-violet-600"
                                aria-label="Search"
                            >
                                <svg
                                    className="h-5 w-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M21 21l-4.35-4.35m1.35-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
                                    />
                                </svg>
                            </button>
                        </form>
                    </div>

                    {/* trending tags */}
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-white/55 mb-80">
                        <span className="mr-1">Trending Position</span>
                        {trending.map((item) => (
                            <span
                                key={item}
                                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-white/75"
                            >
                                {item}
                            </span>
                        ))}
                    </div>

                    {/* lower hero text */}
                    <div className="mt-auto pb-8 pt-20 text-center">
                        <div className="mx-auto max-w-4xl rounded-full border border-white/10 bg-black/30 px-6 py-2 text-sm text-white/70 backdrop-blur-md">
                            Assisting over <span className="text-white">15,000 job seekers</span>{" "}
                            find their dream positions.
                        </div>

                        {/* stats cards */}
                        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {stats.map((stat) => (
                                <div
                                    key={stat.label}
                                    className="rounded-2xl border border-white/10 bg-black/80 p-6 text-left shadow-2xl backdrop-blur-md transition hover:-translate-y-1 hover:bg-black/90"
                                >
                                    <div className="mb-8 text-white/90">
                                        <svg
                                            className="h-5 w-5"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="1.8"
                                                d="M12 8c-1.657 0-3 1.343-3 3v4h6v-4c0-1.657-1.343-3-3-3zm0 0V6m0 0a2 2 0 100-4 2 2 0 000 4zm0 0h.01"
                                            />
                                        </svg>
                                    </div>

                                    <div className="text-4xl font-semibold">{stat.value}</div>
                                    <div className="mt-2 text-sm text-white/70">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}