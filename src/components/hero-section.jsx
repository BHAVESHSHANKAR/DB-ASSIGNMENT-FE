import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TextEffect } from '@/components/ui/text-effect'
import { AnimatedGroup } from '@/components/ui/animated-group'
import { HeroHeader } from './header'
import Lottie from 'lottie-react'
import searchingAnimation from '../assets/Searching (1).json'
import dashboardImage from '../assets/image.png'
import { SignInButton, useAuth } from '@clerk/clerk-react'

const transitionVariants = {
    item: {
        hidden: {
            opacity: 0,
            filter: 'blur(12px)',
            y: 12,
        },
        visible: {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            transition: {
                type: 'spring',
                bounce: 0.3,
                duration: 1.5,
            },
        },
    },
}

export default function HeroSection() {
    const { isSignedIn } = useAuth()
    const navigate = useNavigate()

    const handleExploreClick = () => {
        if (isSignedIn) {
            navigate('/search')
        }
    }

    const handleDashboardClick = () => {
        if (isSignedIn) {
            navigate('/dashboard')
        }
    }

    return (
        <>
            <HeroHeader />
            <main className="overflow-hidden">
                <div
                    aria-hidden
                    className="absolute inset-0 isolate hidden contain-strict lg:block">
                    <div
                        className="w-140 h-320 -translate-y-87.5 absolute left-0 top-0 -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(0,0%,85%,.08)_0,hsla(0,0%,55%,.02)_50%,hsla(0,0%,45%,0)_80%)]" />
                    <div
                        className="h-320 absolute left-0 top-0 w-60 -rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.06)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)] [translate:5%_-50%]" />
                    <div
                        className="h-320 -translate-y-87.5 absolute left-0 top-0 w-60 -rotate-45 bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.04)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)]" />
                </div>
                <section>
                    <div className="relative pt-24">
                        <div
                            className="absolute inset-0 -z-10 size-full [background:radial-gradient(125%_125%_at_50%_100%,transparent_0%,var(--color-background)_75%)]"></div>
                        <div className="mx-auto max-w-7xl px-3 sm:px-4 md:px-6 lg:px-8">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
                                {/* Left Column - Text Content */}
                                <div className="text-center lg:text-left order-2 lg:order-1">
                                    <TextEffect
                                        preset="fade-in-blur"
                                        speedSegment={0.3}
                                        as="h1"
                                        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-balance leading-tight">
                                        Discover & Star Amazing Repositories
                                    </TextEffect>
                                    <TextEffect
                                        per="line"
                                        preset="fade-in-blur"
                                        speedSegment={0.3}
                                        delay={0.5}
                                        as="p"
                                        className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0">
                                        RepoStar helps you search, discover, and curate your favorite GitHub repositories. Build your personal collection of amazing open-source projects with ease.
                                    </TextEffect>

                                    <AnimatedGroup
                                        variants={{
                                            container: {
                                                visible: {
                                                    transition: {
                                                        staggerChildren: 0.05,
                                                        delayChildren: 0.75,
                                                    },
                                                },
                                            },
                                            ...transitionVariants,
                                        }}
                                        className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
                                        <div
                                            key={1}
                                            className="bg-foreground/10 rounded-[calc(var(--radius-xl)+0.125rem)] border p-0.5 w-full sm:w-auto max-w-xs sm:max-w-none">
                                            {isSignedIn ? (
                                                <Button asChild size="lg" className="rounded-xl px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base w-full sm:w-auto">
                                                    <Link to="/search">
                                                        <span>Start Exploring</span>
                                                    </Link>
                                                </Button>
                                            ) : (
                                                <SignInButton mode="modal">
                                                    <Button size="lg" className="rounded-xl px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base w-full sm:w-auto">
                                                        <span>Start Exploring</span>
                                                    </Button>
                                                </SignInButton>
                                            )}
                                        </div>
                                        {isSignedIn ? (
                                            <Button
                                                key={2}
                                                asChild
                                                size="lg"
                                                variant="ghost"
                                                className="rounded-xl px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base w-full sm:w-auto max-w-xs sm:max-w-none">
                                                <Link to="/dashboard">
                                                    <span>View Dashboard</span>
                                                </Link>
                                            </Button>
                                        ) : (
                                            <SignInButton mode="modal">
                                                <Button
                                                    key={2}
                                                    size="lg"
                                                    variant="ghost"
                                                    className="rounded-xl px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base w-full sm:w-auto max-w-xs sm:max-w-none">
                                                    <span>View Dashboard</span>
                                                </Button>
                                            </SignInButton>
                                        )}
                                    </AnimatedGroup>
                                </div>

                                {/* Right Column - GitHub Profile/Repository Mockup */}
                                <div className="relative order-1 lg:order-2 mt-4 sm:mt-6 lg:mt-0">
                                    <div className="relative mx-auto max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">
                                        {/* GitHub Profile Card Mockup */}
                                        <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl sm:shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                                            {/* Header */}
                                            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 sm:p-6">
                                                <div className="flex items-center space-x-3 sm:space-x-4">
                                                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                                                        <svg className="w-7 h-7 sm:w-10 sm:h-10 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                                                        </svg>
                                                    </div>
                                                    <div className="text-white min-w-0">
                                                        <h3 className="text-lg sm:text-xl font-bold truncate">awesome-dev</h3>
                                                        <p className="text-blue-100 text-sm sm:text-base truncate">@awesome-developer</p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Repository List */}
                                            <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                                                {/* Repository Item 1 */}
                                                <div className="flex items-center justify-between p-2.5 sm:p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                                    <div className="flex items-center space-x-2.5 sm:space-x-3 min-w-0 flex-1">
                                                        <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-yellow-400 rounded-full flex-shrink-0"></div>
                                                        <div className="min-w-0 flex-1">
                                                            <p className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base truncate">react-awesome-ui</p>
                                                            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">Modern React components</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400 flex-shrink-0 ml-2">
                                                        <span>⭐ 2.1k</span>
                                                    </div>
                                                </div>

                                                {/* Repository Item 2 */}
                                                <div className="flex items-center justify-between p-2.5 sm:p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                                    <div className="flex items-center space-x-2.5 sm:space-x-3 min-w-0 flex-1">
                                                        <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-blue-500 rounded-full flex-shrink-0"></div>
                                                        <div className="min-w-0 flex-1">
                                                            <p className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base truncate">node-api-starter</p>
                                                            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">Express.js API boilerplate</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400 flex-shrink-0 ml-2">
                                                        <span>⭐ 856</span>
                                                    </div>
                                                </div>

                                                {/* Repository Item 3 */}
                                                <div className="flex items-center justify-between p-2.5 sm:p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                                    <div className="flex items-center space-x-2.5 sm:space-x-3 min-w-0 flex-1">
                                                        <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-500 rounded-full flex-shrink-0"></div>
                                                        <div className="min-w-0 flex-1">
                                                            <p className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base truncate">python-ml-toolkit</p>
                                                            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">Machine learning utilities</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400 flex-shrink-0 ml-2">
                                                        <span>⭐ 1.3k</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Footer */}
                                            <div className="px-4 sm:px-6 py-3 sm:py-4 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-600">
                                                <div className="flex items-center justify-between text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                                                    <span>42 repositories</span>
                                                    <span>1.2k followers</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Floating Star Animation */}
                                        <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 animate-bounce">
                                            <div className="bg-yellow-400 text-white p-2 sm:p-3 rounded-full shadow-lg">
                                                <svg className="w-4 h-4 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        {/* Main Hero Section Big Card */}
                        <AnimatedGroup
                            variants={{
                                container: {
                                    visible: {
                                        transition: {
                                            staggerChildren: 0.05,
                                            delayChildren: 0.75,
                                        },
                                    },
                                },
                                ...transitionVariants,
                            }}>
                            <div
                                className="relative mt-6 sm:mt-8 md:mt-12 lg:mt-20 overflow-hidden px-3 sm:px-4 md:px-6">
                                <div
                                    aria-hidden
                                    className="bg-linear-to-b to-background absolute inset-0 z-10 from-transparent from-35%" />
                                <div
                                    className="inset-shadow-2xs ring-background dark:inset-shadow-white/20 bg-background relative mx-auto max-w-xs sm:max-w-2xl md:max-w-4xl lg:max-w-5xl overflow-hidden rounded-xl sm:rounded-2xl border p-3 sm:p-4 shadow-lg shadow-zinc-950/15 ring-1">
                                    <div className="aspect-video sm:aspect-15/8 relative rounded-lg sm:rounded-2xl overflow-hidden bg-gray-50 dark:bg-gray-800">
                                        <img 
                                            src={dashboardImage} 
                                            alt="RepoStar Dashboard Preview"
                                            className="w-full h-full object-contain object-center"
                                        />
                                    </div>
                                </div>
                            </div>
                        </AnimatedGroup>

                    </div>
                </section>
                <section className="bg-background py-16 md:py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                                How RepoStar Works
                            </h2>
                            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                                Discover, star, and organize your favorite GitHub repositories in just a few clicks
                            </p>
                        </div>
                        
                        <div className="group relative">
                            <div
                                className="absolute inset-0 z-10 flex scale-95 items-center justify-center opacity-0 duration-500 group-hover:scale-100 group-hover:opacity-100">
                                {isSignedIn ? (
                                    <Link to="/search" className="block text-sm duration-150 hover:opacity-75 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium">
                                        <span>Start Exploring Repositories</span>
                                        <ChevronRight className="ml-2 inline-block w-4 h-4" />
                                    </Link>
                                ) : (
                                    <SignInButton mode="modal">
                                        <button className="block text-sm duration-150 hover:opacity-75 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium">
                                            <span>Start Exploring Repositories</span>
                                            <ChevronRight className="ml-2 inline-block w-4 h-4" />
                                        </button>
                                    </SignInButton>
                                )}
                            </div>
                            <div className="group-hover:blur-sm mx-auto flex justify-center transition-all duration-500 group-hover:opacity-50">
                                <div className="max-w-md sm:max-w-lg w-full">
                                    <Lottie 
                                        animationData={searchingAnimation}
                                        loop={true}
                                        autoplay={true}
                                        style={{ width: '100%', height: 'auto' }}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Feature Steps */}
                        <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
                            <div className="text-center">
                                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                                    <svg className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">Search</h3>
                                <p className="text-sm sm:text-base text-muted-foreground px-2">Find repositories by keywords, topics, or programming languages</p>
                            </div>
                            
                            <div className="text-center">
                                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                                    <svg className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-600 dark:text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                                    </svg>
                                </div>
                                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">Star</h3>
                                <p className="text-sm sm:text-base text-muted-foreground px-2">Star your favorite repositories to save them to your collection</p>
                            </div>
                            
                            <div className="text-center sm:col-span-2 md:col-span-1">
                                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                                    <svg className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                    </svg>
                                </div>
                                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">Organize</h3>
                                <p className="text-sm sm:text-base text-muted-foreground px-2">View and manage all your starred repositories in one dashboard</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}
