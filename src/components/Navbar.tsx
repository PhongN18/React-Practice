import {Menu, X} from "lucide-react";
import {useState} from "react";

type NavbarProps = {
    scrolled: boolean;
};

const Navbar = ({ scrolled }: NavbarProps) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    return (
        <nav className={`fixed top-0 w-full z-50 duration-300 ${
            scrolled 
                ? "bg-slate-950/80 backdrop-blur-lg border-b border-slate-800" 
                : "bg-slate-950/20 backdrop-blur-sm"}`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
                    <div className="flex items-center space-x-1 group cursor-pointer">
                        <div>
                            <img src="/logo.png" alt="CodeFlow" className="w-6 h-8 sm:w-8 sm:h-10" />
                        </div>
                        <span className="text-lg sm:text-xl md:text-2xl font-medium">
                            <span className="text-white">Code</span>
                            <span className="text-blue-400">Flow</span>
                        </span>
                    </div>

                    {/* Nav Links */}
                    <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
                        <a href="#features" className="text-gray-300 hover:text-white text-sm lg:text-base">Features</a>
                        <a href="#pricing" className="text-gray-300 hover:text-white text-sm lg:text-base">Pricing</a>
                        <a href="#testimonials" className="text-gray-300 hover:text-white text-sm lg:text-base">Testimonials</a>
                    </div>

                    <button
                        className="md:hidden p-2 text-gray-300 hover:text-white"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {!mobileMenuOpen ? (
                            <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
                        ) : (
                            <X className="w-5 h-5 sm:w-6 sm:h-6" />
                        )}
                    </button>

                    {mobileMenuOpen && (
                        <div className="md:hidden bg-slate-950/95 backdrop-blur-lg border-t border-slate-800 slide-in-from-top animate-in duration-300">
                            <div className="px-4 py-4 sm:py-6 space-y-3 sm:space-y-4 ">
                                <a href="#features"
                                   className="block text-gray-300 hover:text-white text-sm lg:text-base"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Features
                                </a>
                                <a href="#pricing"
                                   className="block text-gray-300 hover:text-white text-sm lg:text-base"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Pricing
                                </a>
                                <a href="#testimonials"
                                   className="block text-gray-300 hover:text-white text-sm lg:text-base"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Testimonials
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    )
}
export default Navbar
