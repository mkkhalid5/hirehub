'use client';

import Image from "next/image";
import React, { useState } from "react";
import bannerImage from "../images/globe.png";
import { motion, AnimatePresence } from "motion/react";

const stats = [
    { value: "50K", label: "Active Jobs" },
    { value: "12K", label: "Companies" },
    { value: "2M", label: "Job Seekers" },
    { value: "97%", label: "Satisfaction Rate" },
];

const trending = ["Product Designer", "AI Engineering", "DevOps Engineer"];

const suggestions = [
    "Product Designer",
    "AI Engineering",
    "DevOps Engineer",
    "Frontend Developer",
    "Backend Developer",
    "UI/UX Designer",
    "Data Scientist",
];

export default function HeroBanner() {

    const [query, setQuery] = useState("");
    const [filtered, setFiltered] = useState([]);
    const [show, setShow] = useState(false);

    const handleChange = (e) => {
        const value = e.target.value;
        setQuery(value);

        if (!value) {
            setFiltered([]);
            setShow(false);
            return;
        }

        const result = suggestions.filter((item) =>
            item.toLowerCase().includes(value.toLowerCase())
        );

        setFiltered(result);
        setShow(true);
    };

    return (
        <div>
            <section className="relative overflow-hidden bg-black text-white">

                {/* Background */}
                <div className="absolute inset-0">
                    <Image
                        src={bannerImage}
                        alt="Hero banner background"
                        fill
                        className="h-full w-full object-cover"
                    />
                </div>

                <div className="absolute inset-0 bg-black/65" />

                <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-10 sm:px-6 lg:px-8">

                    {/* badge */}
                    <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs text-white/75 backdrop-blur-md">
                        💼 <span className="font-semibold text-white">50,000+</span> NEW JOBS THIS MONTH
                    </div>

                    {/* heading */}
                    <div className="mx-auto mt-8 max-w-3xl text-center">
                        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                            Find Your Dream Job Today
                        </h1>
                        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/70">
                            HireLoop connects top talent with world-class companies.
                        </p>
                    </div>

                    {/* search */}
                    <div className="mx-auto mt-8 w-full max-w-3xl">

                        <div className="flex overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md relative">

                            {/* input 1 */}
                            <div className="flex flex-1 items-center gap-3 px-4 py-4 relative">
                                <input
                                    type="text"
                                    value={query}
                                    onChange={handleChange}
                                    onFocus={() => query && setShow(true)}
                                    placeholder="Job title, skill or company"
                                    className="w-full bg-transparent text-sm outline-none placeholder:text-white/45"
                                />

                                {/* TYPEAHEAD DROPDOWN */}
                                <AnimatePresence>
                                    {show && filtered.length > 0 && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 8, scale: 0.98 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 8, scale: 0.98 }}
                                            transition={{ duration: 0.18 }}
                                            className="absolute left-0 right-0 top-full mt-2 rounded-xl border border-white/10 bg-black/80 backdrop-blur-md overflow-hidden z-50"
                                        >
                                            {filtered.map((item, i) => (
                                                <motion.div
                                                    key={item}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: i * 0.05 }}
                                                    onClick={() => {
                                                        setQuery(item);
                                                        setShow(false);
                                                    }}
                                                    className="cursor-pointer px-4 py-3 text-sm text-white/80 hover:bg-white/10"
                                                >
                                                    {item}
                                                </motion.div>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            <div className="hidden w-px bg-white/10 sm:block" />

                            {/* location input */}
                            <div className="flex flex-1 items-center gap-3 px-4 py-4">
                                <input
                                    type="text"
                                    placeholder="Location or Remote"
                                    className="w-full bg-transparent text-sm outline-none placeholder:text-white/45"
                                />
                            </div>

                            {/* button */}
                            <button className="bg-violet-500 px-5 hover:bg-violet-600 transition">
                                🔍
                            </button>
                        </div>
                    </div>

                    {/* trending */}
                    <div className="mt-5 flex flex-wrap justify-center gap-2 text-xs text-white/55">
                        <span>Trending:</span>
                        {trending.map((item) => (
                            <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-white/75">
                                {item}
                            </span>
                        ))}
                    </div>

                    {/* stats */}
                    <div className="mt-auto pb-10 pt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {stats.map((stat) => (
                            <motion.div
                                key={stat.label}
                                className="rounded-2xl border border-white/10 bg-black/80 p-6"
                                whileHover={{ scale: 1.05 }}
                            >
                                <div className="text-4xl font-semibold">{stat.value}</div>
                                <div className="mt-2 text-sm text-white/70">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </section>
        </div>
    );
}