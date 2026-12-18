"use client";
import { Fragment, useEffect, useState } from "react";
import {
  Dialog,
  Disclosure,
  Popover,
  Transition,
  PopoverPanel,
  PopoverButton,
  PopoverGroup,
  DisclosureButton,
  DisclosurePanel,
  DialogBackdrop,
  DialogPanel,
} from "@headlessui/react";
import { IoIosArrowDown } from "react-icons/io";
import { MdOutlineClose } from "react-icons/md";
import { FaBars } from "react-icons/fa";
import Link from "next/link";
import { useRouter } from "next/router";
import { getServices } from "../data/services";
import { useT } from "../i18n";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Example() {
  const { t, locale, isArabic } = useT();
  const services = getServices(locale);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [menuClosing, setMenuClosing] = useState(false);
  // Play the slide-out animation first, then really close the menu.
  const closeMenu = () => {
    if (menuClosing) return;
    setMenuClosing(true);
    setTimeout(() => {
      setMobileMenuOpen(false);
      setMenuClosing(false);
    }, 300);
  };
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  // Doctors and admins get a link to the dashboard.
  const [isStaff, setIsStaff] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const isHome = router.pathname === "/";
  const dark = isHome && scrolled; // home page, after scrolling: dark bar
  const light = !isHome; // inner pages: light bar, so it stands out from dark banners

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsLoggedIn(Boolean(localStorage.getItem("Token1")));
    const role = localStorage.getItem("UserRole");
    setIsStaff(role === "admin" || role === "doctor");
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("Token1");
    localStorage.removeItem("UserRole");
    localStorage.removeItem("UserName");
    setIsLoggedIn(false);
    setIsStaff(false);
    router.push("/register/signIn");
  };

  // Menu slides in from the side the language reads from.
  const slideIn = isArabic ? "animate-menu-in-rtl" : "animate-menu-in";
  const slideOut = isArabic ? "animate-menu-out-rtl" : "animate-menu-out";

  const linkClass = "text-base font-normal leading-6 text-inherit no-underline";

  return (
    <header
      className={`fixed top-0 w-full z-20 transition-colors duration-300 ${
        dark
          ? "bg-main-color text-white shadow-lg border-b border-primary-color/40"
          : light
            ? "bg-cream/90 text-main-color border-b border-primary-color/25 backdrop-blur-md"
            : "bg-transparent text-white"
      }`}
    >
      <nav className="container mx-auto flex items-center justify-between" aria-label="Global">
        <div className="flex lg:flex-1">
          <Link
            href="/"
            className={`relative flex items-center no-underline transition-all duration-300 ${
              light ? "py-3" : dark ? "py-3" : "py-3 sm:py-2 sm:ps-5"
            }`}
          >
            <span className="sr-only">{t("brand")}</span>
            <img
              src={light ? "/logo-dark-tooth.png" : "/logo-tooth.png"}
              alt=""
              aria-hidden="true"
              className={
                light
                  ? "relative h-8 xl:h-9 w-auto me-2.5 sm:me-3"
                  : dark
                    ? "relative h-8 xl:h-9 w-auto me-2.5 sm:me-3"
                    : "relative h-9 w-auto me-2.5 sm:me-0 sm:absolute sm:start-0 sm:top-1/2 sm:-translate-y-1/2 sm:opacity-45 sm:h-14 xl:h-20"
              }
            />
            <img
              src={light ? "/logo-dark-text.png" : "/logo-text.png"}
              alt={t("brand")}
              className={`relative z-10 w-auto transition-all duration-300 ${
                light ? "h-7 sm:h-8 xl:h-9" : dark ? "h-7 sm:h-8 xl:h-9" : "h-7 sm:h-11 xl:h-12"
              }`}
            />
          </Link>
        </div>

        <button
          type="button"
          aria-label={t("nav.openMenu")}
          className="lg:hidden p-2 -me-2 text-inherit"
          onClick={() => setMobileMenuOpen(true)}
        >
          <FaBars className="w-6 h-6" />
        </button>

        <div className="hidden lg:block">
          <div
            className={`flex items-center transition-all duration-300 ${light ? "py-0" : dark ? "py-3" : "py-5"}`}
          >
            <PopoverGroup className="hidden lg:flex lg:items-center lg:gap-x-5 xl:gap-x-9">
              <Popover className="relative">
                <PopoverButton className="group flex items-center gap-x-1 text-base font-normal leading-6 text-inherit outline-none">
                  {t("nav.services")}
                  <IoIosArrowDown
                    className="h-4 w-4 flex-none text-inherit transition-transform duration-200 group-data-[open]:rotate-180"
                    aria-hidden="true"
                  />
                </PopoverButton>

                <Transition
                  as={Fragment}
                  enter="transition ease-out duration-200"
                  enterFrom="opacity-0 translate-y-2"
                  enterTo="opacity-100 translate-y-0"
                  leave="transition ease-in duration-150"
                  leaveFrom="opacity-100 translate-y-0"
                  leaveTo="opacity-0 translate-y-2"
                >
                  <PopoverPanel className="absolute -start-24 top-full z-30 mt-5 w-[32rem] rounded-3xl bg-white p-3 text-main-color shadow-2xl ring-1 ring-main-color/10">
                    {({ close }) => (
                      <>
                        {/* little arrow pointing at the button */}
                        <span
                          aria-hidden="true"
                          className="absolute -top-1.5 start-28 h-3 w-3 rotate-45 border-s border-t border-main-color/10 bg-white"
                        />
                        <div className="grid grid-cols-2 gap-1">
                          {services.map((s) => (
                            <Link
                              key={s.slug}
                              href={`/services/${s.slug}`}
                              onClick={() => close()}
                              className="group/item flex items-center rounded-2xl px-4 py-3 text-main-color no-underline transition-colors hover:bg-cream"
                            >
                              <span className="min-w-0">
                                <span className="block text-sm font-semibold leading-tight transition-colors group-hover/item:text-primary-color">
                                  {s.title}
                                </span>
                                <span className="mt-0.5 line-clamp-2 block text-xs leading-snug text-main-color/75">
                                  {s.summary}
                                </span>
                              </span>
                            </Link>
                          ))}
                        </div>
                        <div className="mt-2 flex items-center justify-between rounded-2xl bg-cream px-4 py-3">
                          <span className="text-xs text-main-color/75">{t("nav.notSure")}</span>
                          <Link
                            href="/services"
                            onClick={() => close()}
                            className="inline-flex items-center gap-2 text-sm font-medium text-primary-color no-underline hover:text-dark-primary-color"
                          >
                            {t("nav.viewAllServices")}
                            <span aria-hidden="true">{isArabic ? "←" : "→"}</span>
                          </Link>
                        </div>
                      </>
                    )}
                  </PopoverPanel>
                </Transition>
              </Popover>

              <Link href="/doctors" className={linkClass}>
                {t("nav.ourDoctors")}
              </Link>
              <Link href="/contact" className={linkClass}>
                {t("nav.contactUs")}
              </Link>

              {isLoggedIn && isStaff && (
                <Link href="/dashboard" locale="en" className={linkClass}>
                  {t("nav.dashboard")}
                </Link>
              )}
              {isLoggedIn ? (
                <button type="button" onClick={handleLogout} className={`${linkClass} bg-transparent p-0`}>
                  {t("nav.logout")}
                </button>
              ) : (
                <Link href="/register/signIn" className={linkClass}>
                  {t("nav.login")}
                </Link>
              )}
            </PopoverGroup>

            <LanguageSwitcher tone={light ? "light" : "dark"} className="ms-6" />

            <Link
              href="/booking"
              className={`ms-4 xl:ms-6 whitespace-nowrap rounded-full px-5 py-1.5 text-base font-medium no-underline transition-colors ${
                light
                  ? "bg-primary-color text-white hover:bg-dark-primary-color"
                  : "bg-primary-color text-white hover:bg-white hover:!text-main-color"
              }`}
            >
              {t("nav.bookNow")}
            </Link>
          </div>
        </div>
      </nav>

      {/* Phone menu */}
      <Dialog open={mobileMenuOpen} onClose={closeMenu} className="relative z-50 lg:hidden">
        <DialogBackdrop
          className={`fixed inset-0 bg-black/60 ${menuClosing ? "animate-fade-out" : "animate-fade-in"}`}
        />
        <div className="fixed inset-0 flex justify-end">
          <DialogPanel
            className={`flex h-full w-full max-w-sm flex-col bg-main-color text-white shadow-2xl ${
              menuClosing ? slideOut : slideIn
            }`}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <Link href="/" className="flex items-center gap-2 no-underline" onClick={() => closeMenu()}>
                <img src="/logo-tooth.png" alt="" aria-hidden="true" className="h-8 w-auto" />
                <img src="/logo-text.png" alt={t("brand")} className="h-7 w-auto" />
              </Link>
              <button
                type="button"
                aria-label={t("nav.closeMenu")}
                className="p-2 -me-2 text-white"
                onClick={() => closeMenu()}
              >
                <MdOutlineClose className="h-7 w-7" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="m-0 list-none p-0">
                <li className="border-b border-white/10">
                  <Link
                    href="/"
                    onClick={() => closeMenu()}
                    className="block py-4 font-display text-2xl text-white no-underline"
                  >
                    {t("nav.home")}
                  </Link>
                </li>
                <li className="border-b border-white/10">
                  <Disclosure>
                    <DisclosureButton className="flex w-full items-center justify-between py-4 font-display text-2xl text-white">
                      {t("nav.services")}
                      <IoIosArrowDown className="h-5 w-5 text-primary-color" aria-hidden="true" />
                    </DisclosureButton>
                    <DisclosurePanel className="pb-3">
                      {services.map((s) => (
                        <Link
                          key={s.slug}
                          href={`/services/${s.slug}`}
                          onClick={() => closeMenu()}
                          className="block py-2 ps-3 text-base text-white/70 no-underline hover:text-white"
                        >
                          {s.title}
                        </Link>
                      ))}
                    </DisclosurePanel>
                  </Disclosure>
                </li>
                <li className="border-b border-white/10">
                  <Link
                    href="/doctors"
                    onClick={() => closeMenu()}
                    className="block py-4 font-display text-2xl text-white no-underline"
                  >
                    {t("nav.ourDoctors")}
                  </Link>
                </li>
                <li className="border-b border-white/10">
                  <Link
                    href="/contact"
                    onClick={() => closeMenu()}
                    className="block py-4 font-display text-2xl text-white no-underline"
                  >
                    {t("nav.contactUs")}
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="space-y-4 border-t border-white/10 px-6 py-6">
              <Link
                href="/booking"
                onClick={() => closeMenu()}
                className="block rounded-full bg-primary-color py-3 text-center text-sm font-medium text-white no-underline transition-colors hover:bg-dark-primary-color"
              >
                {t("nav.bookNow")}
              </Link>
              <div className="flex items-center justify-between text-sm">
                <LanguageSwitcher tone="dark" />
                {isLoggedIn && isStaff && (
                  <Link href="/dashboard" locale="en" onClick={() => closeMenu()} className="text-white no-underline">
                    {t("nav.dashboard")}
                  </Link>
                )}
                {isLoggedIn ? (
                  <button
                    type="button"
                    className="text-white/80"
                    onClick={() => {
                      closeMenu();
                      handleLogout();
                    }}
                  >
                    {t("nav.logout")}
                  </button>
                ) : (
                  <Link href="/register/signIn" onClick={() => closeMenu()} className="text-white/80 no-underline">
                    {t("nav.login")}
                  </Link>
                )}
              </div>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </header>
  );
}
