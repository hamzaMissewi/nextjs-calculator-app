"use client";
import { FolderDot, Github, Linkedin, MailIcon, ProjectorIcon } from "lucide-react";
import { DropdownMenuComponent } from "./dropdown-menu";

export function HeaderPersonalLinks() {
    return (
        <DropdownMenuComponent
            menuTitle="Personal Links"
            menuData={[
                {
                    title: 'LinkedIn',
                    href: 'https://www.linkedin.com/in/hamzamissaoui',
                    icon: Linkedin,
                    description: 'Professional profile & connections'
                },
                {
                    title: 'GitHub',
                    href: 'https://github.com/hamzaMissewi',
                    icon: Github,
                    description: 'Open source projects & contributions'
                },
                {
                    title: 'Portfolio',
                    href: 'https://www.hamzamissaoui.dev',
                    icon: FolderDot,
                    description: 'Personal portfolio & showcase'
                },
                {
                    title: 'My Projects',
                    href: 'https://link.hamzamissaoui.dev/projects',
                    icon: ProjectorIcon,
                    description: 'All projects in one place'
                },
                // {
                //     title: 'Live Portfolio',
                //     href: 'https://www.hamzamissaoui.online',
                //     icon: ExternalLinkIcon,
                //     description: 'Real-time portfolio & demos'
                // },
                {
                    title: 'Email (.dev)',
                    href: 'mailto:contact@hamzamissaoui.dev',
                    icon: MailIcon,
                    description: 'Get in touch for collaborations'
                },
                // {
                //     title: 'Email (.online)',
                //     href: 'mailto:contact@hamzamissaoui.online',
                //     icon: MailIcon,
                //     description: 'Business inquiries & opportunities'
                // },
                {
                    title: 'HackerRank',
                    href: 'https://www.hackerrank.com/hamza_missaoui47',
                    icon: ProjectorIcon,
                    description: 'Coding profile & rankings'
                },
                // {
                //     title: 'Calendly',
                //     href: 'https://calendly.com/hamza-missaoui28',
                //     icon: ProjectorIcon,
                //     description: 'Schedule meetings & consultations'
                // }
            ]}
        />
    );
}

export function HamzaLinks() {
    return (
        <div className="space-y-2 p-4 bg-linear-to-br from-slate-50/50 to-slate-100/50 dark:from-slate-900/50 dark:to-slate-800/50 rounded-lg border border-slate-200/50 dark:border-slate-700/50 shadow-xl">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-4 text-center">Quick Links</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <a
                    href="https://link.hamzamissaoui.dev/projects"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative overflow-hidden rounded-lg border border-slate-300/50 dark:border-slate-600/50 bg-white dark:bg-slate-800 p-4 transition-all duration-300 hover:border-cyan-500/70 hover:shadow-lg hover:shadow-cyan-500/20 transform hover:scale-105"
                >
                    <div className="flex items-center gap-3">
                        <ProjectorIcon className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
                        <div>
                            <h4 className="font-semibold text-slate-800 dark:text-slate-200">Projects Hub</h4>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">All projects in one place</p>
                        </div>
                    </div>
                    <div className="absolute inset-0 bg-linear-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </a>

                <a
                    href="https://hamza-mswi-website-2026.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative overflow-hidden rounded-lg border border-slate-300/50 dark:border-slate-600/50 bg-white dark:bg-slate-800 p-4 transition-all duration-300 hover:border-cyan-500/70 hover:shadow-lg hover:shadow-cyan-500/20 transform hover:scale-105"
                >
                    <div className="flex items-center gap-3">
                        <ProjectorIcon className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
                        <div>
                            <h4 className="font-semibold text-slate-800 dark:text-slate-200">Third Portfolio</h4>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Latest work & showcases</p>
                        </div>
                    </div>
                    <div className="absolute inset-0 bg-linear-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </a>

                <a
                    href="https://hamza-missaoui-website.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative overflow-hidden rounded-lg border border-slate-300/50 dark:border-slate-600/50 bg-white dark:bg-slate-800 p-4 transition-all duration-300 hover:border-cyan-500/70 hover:shadow-lg hover:shadow-cyan-500/20 transform hover:scale-105"
                >
                    <div className="flex items-center gap-3">
                        <ProjectorIcon className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
                        <div>
                            <h4 className="font-semibold text-slate-800 dark:text-slate-200">4th Portfolio</h4>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Evolution of work & experiments</p>
                        </div>
                    </div>
                    <div className="absolute inset-0 bg-linear-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </a>
            </div>

            <div className="mt-4 space-y-2">
                <h4 className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2 text-center">Connect & Contact</h4>

                <div className="flex flex-wrap gap-2 justify-center">
                    <a
                        href="https://www.linkedin.com/in/hamzamissaoui"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative overflow-hidden rounded-lg border border-slate-300/50 dark:border-slate-600/50 bg-white dark:bg-slate-800 p-3 transition-all duration-300 hover:border-blue-600/70 hover:shadow-lg hover:shadow-blue-500/20 transform hover:scale-105"
                    >
                        <Linkedin className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                        <span className="ml-2 text-sm font-medium text-slate-700 dark:text-slate-300">LinkedIn</span>
                    </a>

                    <a
                        href="https://github.com/hamzaMissewi"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative overflow-hidden rounded-lg border border-slate-300/50 dark:border-slate-600/50 bg-white dark:bg-slate-800 p-3 transition-all duration-300 hover:border-cyan-500/70 hover:shadow-lg hover:shadow-cyan-500/20 transform hover:scale-105"
                    >
                        <Github className="h-5 w-5 text-slate-700 dark:text-slate-300" />
                        <span className="ml-2 text-sm font-medium text-slate-700 dark:text-slate-300">GitHub</span>
                    </a>

                    <div className="flex gap-2">
                        <a
                            href="mailto:contact@hamzamissaoui.dev"
                            className="group relative overflow-hidden rounded-lg border border-slate-300/50 dark:border-slate-600/50 bg-white dark:bg-slate-800 p-3 transition-all duration-300 hover:border-green-600/70 hover:shadow-lg hover:shadow-green-500/20 transform hover:scale-105"
                        >
                            <MailIcon className="h-5 w-5 text-green-600 dark:text-green-400" />
                            <span className="ml-2 text-sm font-medium text-slate-700 dark:text-slate-300">Email</span>
                        </a>

                        <a
                            href="mailto:contact@hamzamissaoui.online"
                            className="group relative overflow-hidden rounded-lg border border-slate-300/50 dark:border-slate-600/50 bg-white dark:bg-slate-800 p-3 transition-all duration-300 hover:border-green-600/70 hover:shadow-lg hover:shadow-green-500/20 transform hover:scale-105"
                        >
                            <MailIcon className="h-5 w-5 text-green-600 dark:text-green-400" />
                            <span className="ml-2 text-sm font-medium text-slate-700 dark:text-slate-300">Email</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}