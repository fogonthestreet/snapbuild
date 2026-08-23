"use client";
import { useEffect, useRef, useState } from "react";
import cx from "classnames";
import styles from "./Header.module.css";
import HeaderBar from "./HeaderBar";
import HeaderMobileMenu from "./HeaderMobileMenu";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 12);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);
  useEffect(() => {
    const closeMenuOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    const closeMenuOutsideHeader = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node))
        setIsMenuOpen(false);
    };
    document.addEventListener("keydown", closeMenuOnEscape);
    document.addEventListener("mousedown", closeMenuOutsideHeader);
    return () => {
      document.removeEventListener("keydown", closeMenuOnEscape);
      document.removeEventListener("mousedown", closeMenuOutsideHeader);
    };
  }, []);
  return (
    <section
      ref={headerRef}
      className={cx(
        styles.header,
        styles.ddsHeader,
        styles.ddsMain,
        isScrolled && styles.isScrolled,
      )}
      data-cms-section="header.main"
      data-section-id="019f8703-47cb-75b5-a38e-b7781ba182e2"
      data-template-id="d79698c3-0022-5a62-bab3-44a94925e7c7"
      id="header"
    >
      <input
        className={styles.ddsMainToggle}
        id="dds-main-toggle"
        type="checkbox"
        aria-hidden="true"
        checked={isMenuOpen}
        onChange={(event) => setIsMenuOpen(event.target.checked)}
      />
      <HeaderBar
        isMenuOpen={isMenuOpen}
        onMenuToggle={() => setIsMenuOpen((isOpen) => !isOpen)}
      />
      <HeaderMobileMenu
        isMenuOpen={isMenuOpen}
        onNavigate={() => setIsMenuOpen(false)}
      />
    </section>
  );
}
