import Link from "next/link";
import {
    LogoFacebook,
    LogoLinkedin,
    LogoGithub,
} from "@gravity-ui/icons";

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black text-white">
            <div className="mx-auto max-w-7xl px-6 py-16">
                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

                    {/* Brand */}
                    <div>
                        <Link href="/" className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-lg font-bold">
                                H
                            </div>

                            <div>
                                <h2 className="text-xl font-bold">
                                    HireHub
                                </h2>
                            </div>
                        </Link>

                        <p className="mt-6 max-w-xs text-sm leading-7 text-zinc-400">
                            Connect talented professionals with companies
                            that are hiring. Discover opportunities and
                            build your career with confidence.
                        </p>

                        {/* Social */}
                        <div className="mt-8 flex gap-3">
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-zinc-400 transition-all hover:bg-violet-600 hover:text-white"
                            >
                                <LogoFacebook className="size-5" />
                            </a>

                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-zinc-400 transition-all hover:bg-violet-600 hover:text-white"
                            >
                                <LogoLinkedin className="size-5" />
                            </a>

                            <a
                                href="https://x.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-zinc-400 transition-all hover:bg-violet-600 hover:text-white"
                            >
                                <LogoGithub className="size-5" />
                            </a>
                        </div>
                    </div>

                    {/* Job Seekers */}
                    <div>
                        <h3 className="mb-5 font-semibold text-violet-400">
                            Job Seekers
                        </h3>

                        <ul className="space-y-4 text-zinc-400">
                            <li>
                                <Link href="/jobs">Browse Jobs</Link>
                            </li>

                            <li>
                                <Link href="/remote-jobs">
                                    Remote Jobs
                                </Link>
                            </li>

                            <li>
                                <Link href="/salary-guide">
                                    Salary Guide
                                </Link>
                            </li>

                            <li>
                                <Link href="/career-resources">
                                    Career Resources
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Employers */}
                    <div>
                        <h3 className="mb-5 font-semibold text-violet-400">
                            Employers
                        </h3>

                        <ul className="space-y-4 text-zinc-400">
                            <li>
                                <Link href="/post-job">
                                    Post a Job
                                </Link>
                            </li>

                            <li>
                                <Link href="/find-talent">
                                    Find Candidates
                                </Link>
                            </li>

                            <li>
                                <Link href="/pricing">
                                    Pricing
                                </Link>
                            </li>

                            <li>
                                <Link href="/recruiter-dashboard">
                                    Recruiter Dashboard
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="mb-5 font-semibold text-violet-400">
                            Company
                        </h3>

                        <ul className="space-y-4 text-zinc-400">
                            <li>
                                <Link href="/about">
                                    About Us
                                </Link>
                            </li>

                            <li>
                                <Link href="/contact">
                                    Contact
                                </Link>
                            </li>

                            <li>
                                <Link href="/blog">
                                    Blog
                                </Link>
                            </li>

                            <li>
                                <Link href="/help-center">
                                    Help Center
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-zinc-500 md:flex-row">
                    <p>
                        © {new Date().getFullYear()} HireHub. All rights
                        reserved.
                    </p>

                    <div className="flex gap-6">
                        <Link href="/terms">
                            Terms & Conditions
                        </Link>

                        <Link href="/privacy">
                            Privacy Policy
                        </Link>

                        <Link href="/cookies">
                            Cookie Policy
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}