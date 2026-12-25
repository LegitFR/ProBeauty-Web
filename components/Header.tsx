"use client";

import { languageOptions } from "@/lib/languages";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Menu,
  X,
  ShoppingBag,
  Heart,
  User,
  LogOut,
  Settings,
} from "lucide-react";
import { useCart } from "./CartContext";
import { useWishlist } from "./WishlistContext";
import { NotificationBell } from "./NotificationBell";
import {
  navigationActions,
  setAuthModalHandlers,
  setCartDrawerHandlers,
} from "./ScrollManager";
import { AuthModal } from "./AuthModal";
import { CartDrawer } from "./CartDrawer";
import { WishlistDrawer } from "./WishlistDrawer";
import { getUser, logout } from "@/lib/api/auth";
import { navigateWithTranslate } from "@/lib/utils/translateNavigation";
import Link from "next/link";
import logoImage from "@/public/probeauty-header.svg";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [showWishlistDrawer, setShowWishlistDrawer] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const [user, setUser] = useState<any>(null);
  const { items } = useCart();
  const { getTotalItems: getWishlistTotal } = useWishlist();

  // Check if we're on a page that needs solid background
  const needsSolidBg = pathname !== "/";

  useEffect(() => {
    // Check if user is logged in
    const userData = getUser();
    setUser(userData);

    // Listen for auth expiration event
    const handleAuthExpired = () => {
      setUser(null);
      setShowAuthModal(true);
    };

    // Listen for storage changes (in case user logs in from another tab)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "user" || e.key === "accessToken") {
        const updatedUser = getUser();
        setUser(updatedUser);
      }
    };

    window.addEventListener("auth-expired", handleAuthExpired);
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("auth-expired", handleAuthExpired);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  useEffect(() => {
    const storedLanguage = window.localStorage.getItem("pb_lang");
    if (storedLanguage) {
      setSelectedLanguage(storedLanguage);
    }
  }, []);

  useEffect(() => {
    // Close user menu when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (showUserMenu && !target.closest(".user-menu-container")) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showUserMenu]);

  const handleLogout = () => {
    logout();
    setUser(null);
    setShowUserMenu(false);
    navigateWithTranslate(router, "/");
  };

  useEffect(() => {
    // Check initial scroll position
    setIsScrolled(window.scrollY > 50);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setAuthModalHandlers({
      isOpen: showAuthModal,
      defaultTab: "login",
      onOpen: (tab) => setShowAuthModal(true),
      onClose: () => setShowAuthModal(false),
    });

    setCartDrawerHandlers({
      isOpen: showCartDrawer,
      onOpen: () => setShowCartDrawer(true),
      onClose: () => setShowCartDrawer(false),
    });
  }, [showAuthModal, showCartDrawer]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistItems = getWishlistTotal();
  const isPortuguese = selectedLanguage === "pt";
  const text = selectedLanguage === "zh-CN"
    ? {
        listBusiness: "商家入驻",
        offers: "优惠",
        myProfile: "个人资料",
        signOut: "退出登录",
        logIn: "登录",
        getStarted: "立即开始",
        shop: "商城",
        salons: "沙龙",
        specialOffers: "特别优惠",
        translate: "语言",
        translateAria: "选择语言",
      }
    : isPortuguese
    ? {
        listBusiness: "Registe a sua empresa",
        offers: "Ofertas",
        myProfile: "Meu perfil",
        signOut: "Sair",
        logIn: "Login",
        getStarted: "Comece agora",
        shop: "Produtos",
        salons: "Salões",
        specialOffers: "Ofertas especiais",
        translate: "Traduzir",
        translateAria: "Traduzir página",
      }
    : {
        listBusiness: "List Your Business",
        offers: "Offers",
        myProfile: "My Profile",
        signOut: "Sign Out",
        logIn: "Log in",
        getStarted: "Get Started",
        shop: "Shop",
        salons: "Salons",
        specialOffers: "Special Offers",
        translate: "Translate",
        translateAria: "Translate page",
      };

  const handleLanguageChange = (nextLanguage: string) => {
    setSelectedLanguage(nextLanguage);
    window.localStorage.setItem("pb_lang", nextLanguage);
    const translateWindow = window as Window & {
      setGoogleTranslateLanguage?: (lang: string) => void;
    };
    translateWindow.setGoogleTranslateLanguage?.(nextLanguage);
    
    // Force a reload to prevent React and Google Translate from fighting over the DOM
    window.location.reload();
  };

  const handleTranslatedNavigation = (href: string) => {
    navigateWithTranslate(router, href);
  };

  return (
    <>
      <header
        translate={selectedLanguage === "zh-CN" ? "no" : undefined}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${selectedLanguage === "zh-CN" ? "notranslate" : ""} ${
          isScrolled || needsSolidBg
            ? "bg-[#1e1e1e] lg:bg-black/95 backdrop-blur-md border-b border-gray-800"
            : "bg-[#1e1e1e] lg:bg-transparent"
        } py-2 sm:py-4`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Logo - Smaller, cleaner */}
            <Link
              href="/"
              onClick={(event) => {
                event.preventDefault();
                handleTranslatedNavigation("/");
              }}
            >
              <div className="flex items-center">
                <img
                  src={logoImage.src}
                  alt="ProBeauty"
                  className="h-[34px] sm:h-[38px] w-auto"
                />
              </div>
            </Link>

            {/* Desktop Navigation - Clean and minimal */}
            <nav className="hidden lg:flex items-center space-x-4 xl:space-x-6">
              <a
                href="https://salon.probeautyapp.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors duration-200 text-sm font-medium"
              >
                {text.listBusiness}
              </a>
              <Link
                href="/offers"
                className="text-gray-300 hover:text-white transition-colors duration-200 text-sm font-medium flex items-center gap-1.5"
                onClick={(event) => {
                  event.preventDefault();
                  handleTranslatedNavigation("/offers");
                }}
              >
                <span className="inline-block animate-pulse">🎁</span>
                {text.offers}
              </Link>
              <div className="relative">
                <select
                  translate="no"
                  value={selectedLanguage}
                  onChange={(event) => handleLanguageChange(event.target.value)}
                  aria-label={text.translateAria}
                  className="bg-black/60 text-gray-200 border border-gray-700 rounded-md px-2 py-1 text-xs font-medium hover:border-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  {languageOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="w-px h-4 bg-gray-700"></div>

              {/* Show user menu or login button */}
              {user ? (
                <div className="relative user-menu-container">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center text-white font-semibold text-sm">
                      {user.name?.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-sm font-medium">{user.name}</span>
                  </button>

                  {/* Dropdown Menu */}
                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-56 bg-[#ECE3DC] rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                      <div className="px-4 py-3 border-b border-gray-200">
                        <p className="text-sm font-semibold text-gray-900">
                          {user.name}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {user.email}
                        </p>
                      </div>
                      <Link
                        href="/profile"
                        onClick={(event) => {
                          event.preventDefault();
                          handleTranslatedNavigation("/profile");
                        }}
                      >
                        <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-[#F7931D] flex items-center space-x-2">
                          <User className="h-4 w-4" />
                          <span>{text.myProfile}</span>
                        </button>
                      </Link>
                      {/* <Link href="/profile/settings">
                        <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-[#F7931D] flex items-center space-x-2">
                          <Settings className="h-4 w-4" />
                          <span>Settings</span>
                        </button>
                      </Link> */}
                      <div className="border-t border-gray-200 mt-2 pt-2">
                        <button
                          onClick={handleLogout}
                          className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2"
                        >
                          <LogOut className="h-4 w-4" />
                          <span>{text.signOut}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm font-medium"
                >
                  {text.logIn}
                </button>
              )}
              {/* Notification Bell - Only show when logged in */}
              {user && <NotificationBell />}
              <button
                onClick={() => setShowWishlistDrawer(true)}
                className="relative p-2 text-gray-300 hover:text-white transition-colors group"
              >
                <Heart
                  className={`h-5 w-5 transition-all ${
                    wishlistItems > 0 ? "fill-red-500 text-red-500" : ""
                  }`}
                />
                {wishlistItems > 0 && (
                  <Badge className="absolute -top-1 -right-1 bg-red-600 text-white text-xs min-w-[1rem] h-4 flex items-center justify-center">
                    {wishlistItems}
                  </Badge>
                )}
              </button>
              <button
                onClick={() => setShowCartDrawer(true)}
                className="relative p-2 text-gray-300 hover:text-white transition-colors"
              >
                <ShoppingBag className="h-5 w-5" />
                {totalItems > 0 && (
                  <Badge className="absolute -top-1 -right-1 bg-orange-600 text-white text-xs min-w-[1rem] h-4 flex items-center justify-center">
                    {totalItems}
                  </Badge>
                )}
              </button>
              <Button
                onClick={() => navigationActions.shop()}
                className="bg-[#F7931D] text-white px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200"
              >
                {text.getStarted}
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center space-x-2 sm:space-x-3">
              {/* Notification Bell - Only show when logged in */}
              {user && <NotificationBell />}
              <button
                onClick={() => setShowWishlistDrawer(true)}
                className="relative p-2 text-gray-300 hover:text-white transition-colors"
              >
                <Heart
                  className={`h-5 w-5 transition-all ${
                    wishlistItems > 0 ? "fill-red-500 text-red-500" : ""
                  }`}
                />
                {wishlistItems > 0 && (
                  <Badge className="absolute -top-1 -right-1 bg-red-600 text-white text-xs min-w-[1rem] h-4 flex items-center justify-center">
                    {wishlistItems}
                  </Badge>
                )}
              </button>
              <button
                onClick={() => setShowCartDrawer(true)}
                className="relative p-2 text-gray-300 hover:text-white transition-colors"
              >
                <ShoppingBag className="h-5 w-5" />
                {totalItems > 0 && (
                  <Badge className="absolute -top-1 -right-1 bg-orange-600 text-white text-xs min-w-[1rem] h-4 flex items-center justify-center">
                    {totalItems}
                  </Badge>
                )}
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-gray-300 hover:text-white transition-colors"
              >
                {isOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="lg:hidden bg-[#1e1e1e] backdrop-blur-md border-t border-gray-800">
              <div className="px-4 py-4 space-y-3">
                {/* User Info in Mobile Menu */}
                {user && (
                  <div className="pb-3 border-b border-gray-700">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center text-white font-semibold">
                        {user.name?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-white font-medium text-sm">
                          {user.name}
                        </p>
                        <p className="text-gray-400 text-xs">{user.email}</p>
                      </div>
                    </div>
                    <Link
                      href="/profile"
                      onClick={(event) => {
                        event.preventDefault();
                        setIsOpen(false);
                        handleTranslatedNavigation("/profile");
                      }}
                    >
                      <button className="w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-colors text-sm font-medium flex items-center gap-2">
                        <User className="h-4 w-4" />
                        {text.myProfile}
                      </button>
                    </Link>
                  </div>
                )}

                <a
                  href="#shop"
                  className="block text-gray-300 hover:text-white transition-colors text-sm font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {text.shop}
                </a>
                <a
                  href="#book"
                  className="block text-gray-300 hover:text-white transition-colors text-sm font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {text.salons}
                </a>
                <a
                  href="https://salon.probeautyapp.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-gray-300 hover:text-white transition-colors text-sm font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {text.listBusiness}
                </a>
                <Link
                  href="/offers"
                  className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors text-sm font-medium"
                  onClick={(event) => {
                    event.preventDefault();
                    setIsOpen(false);
                    handleTranslatedNavigation("/offers");
                  }}
                >
                  <span className="animate-pulse">🎁</span>
                  {text.specialOffers}
                </Link>
                <div className="pt-1">
                  <label className="block text-xs uppercase tracking-wide text-gray-400 mb-2">
                    {text.translate}
                  </label>
                  <select
                    translate="no"
                    value={selectedLanguage}
                    onChange={(event) =>
                      handleLanguageChange(event.target.value)
                    }
                    className="w-full bg-black/60 text-gray-200 border border-gray-700 rounded-md px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-orange-500"
                    aria-label={text.translateAria}
                  >
                    {languageOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="border-t border-gray-700 pt-3">
                  {user ? (
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsOpen(false);
                      }}
                      className="flex items-center gap-2 w-full text-left text-orange-400 hover:text-orange-600 transition-colors text-sm font-medium mb-3"
                    >
                      <LogOut className="h-4 w-4" />
                      {text.signOut}
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setShowAuthModal(true);
                        setIsOpen(false);
                      }}
                      className="block w-full text-left text-gray-300 hover:text-white transition-colors text-sm font-medium mb-3"
                    >
                      {text.logIn}
                    </button>
                  )}
                  <Button
                    onClick={() => {
                      navigationActions.shop();
                      setIsOpen(false);
                    }}
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium"
                  >
                    {text.getStarted}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Modals */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
      <CartDrawer
        isOpen={showCartDrawer}
        onClose={() => setShowCartDrawer(false)}
      />
      <WishlistDrawer
        isOpen={showWishlistDrawer}
        onClose={() => setShowWishlistDrawer(false)}
      />
    </>
  );
}
