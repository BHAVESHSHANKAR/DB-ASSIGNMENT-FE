import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Logo } from '@/components/logo'
import { Menu, X, Search, BookmarkCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import React from 'react'
import { cn } from '@/lib/utils'
import { useScroll } from 'framer-motion'
import { SignInButton, SignUpButton, UserButton, useAuth } from '@clerk/clerk-react'

const menuItems = []

export const HeroHeader = () => {
    const [menuState, setMenuState] = React.useState(false)
    const [scrolled, setScrolled] = React.useState(false)
    const { isSignedIn } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    const { scrollYProgress } = useScroll()

    React.useEffect(() => {
        const unsubscribe = scrollYProgress.on('change', (latest) => {
            setScrolled(latest > 0.05)
        })
        return () => unsubscribe();
    }, [scrollYProgress])

    const handleSearchClick = () => {
        if (location.pathname === '/search') {
            // If already on search page, scroll to top or focus search input
            window.scrollTo({ top: 0, behavior: 'smooth' })
        } else {
            navigate('/search')
        }
    }

    const handleSavedClick = () => {
        navigate('/dashboard')
    }

    return (
        <header>
            <nav
                data-state={menuState && 'active'}
                className={cn(
                    'fixed z-20 w-full border-b transition-colors duration-150',
                    scrolled && 'bg-background/50 backdrop-blur-3xl'
                )}>
                <div className="mx-auto max-w-5xl px-6 transition-all duration-300">
                    <div
                        className="relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4">
                        <div className="flex w-full items-center justify-between gap-12 lg:w-auto">
                            <Link to="/" aria-label="home" className="flex items-center space-x-2">
                                <Logo />
                            </Link>

                            <button
                                onClick={() => setMenuState(!menuState)}
                                aria-label={menuState == true ? 'Close Menu' : 'Open Menu'}
                                className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden">
                                <Menu
                                    className="in-data-[state=active]:rotate-180 in-data-[state=active]:scale-0 in-data-[state=active]:opacity-0 m-auto size-6 duration-200" />
                                <X
                                    className="in-data-[state=active]:rotate-0 in-data-[state=active]:scale-100 in-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200" />
                            </button>

                            <div className="hidden lg:block">
                                <ul className="flex gap-8 text-sm">
                                    {menuItems.map((item, index) => (
                                        <li key={index}>
                                            <Link
                                                to={item.href}
                                                className="text-muted-foreground hover:text-accent-foreground block duration-150">
                                                <span>{item.name}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div
                            className="bg-background in-data-[state=active]:block lg:in-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border p-6 shadow-2xl shadow-zinc-300/20 md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none dark:shadow-none dark:lg:bg-transparent">
                            <div className="lg:hidden">
                                <ul className="space-y-6 text-base">
                                    {menuItems.map((item, index) => (
                                        <li key={index}>
                                            <Link
                                                to={item.href}
                                                className="text-muted-foreground hover:text-accent-foreground block duration-150">
                                                <span>{item.name}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div
                                className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit items-center">
                                {isSignedIn ? (
                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={handleSearchClick}
                                            className={cn(
                                                "p-2 rounded-full hover:bg-accent",
                                                location.pathname === '/search' && "bg-accent text-accent-foreground"
                                            )}
                                            title="Search Repositories"
                                        >
                                            <Search className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={handleSavedClick}
                                            className={cn(
                                                "p-2 rounded-full hover:bg-accent",
                                                location.pathname === '/dashboard' && "bg-accent text-accent-foreground"
                                            )}
                                            title="Saved Repositories"
                                        >
                                            <BookmarkCheck className="h-4 w-4" />
                                        </Button>
                                        <UserButton 
                                            appearance={{
                                                elements: {
                                                    avatarBox: "w-8 h-8"
                                                }
                                            }}
                                        />
                                    </div>
                                ) : (
                                    <>
                                        <SignInButton mode="modal">
                                            <Button variant="outline" size="sm">
                                                <span>Sign In</span>
                                            </Button>
                                        </SignInButton>
                                        <SignUpButton mode="modal">
                                            <Button size="sm">
                                                <span>Sign Up</span>
                                            </Button>
                                        </SignUpButton>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
}