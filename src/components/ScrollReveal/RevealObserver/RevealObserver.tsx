"use client";
import { useEffect } from "react";
export default function RevealObserver({ selector }: { selector: string }) { useEffect(() => { const sections = Array.from(document.querySelectorAll<HTMLElement>(selector)); if (!sections.length) return; const show = (section: HTMLElement) => { section.dataset.scrollRevealVisible = "true"; }; if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) { sections.forEach(show); return; } const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { show(entry.target as HTMLElement); observer.unobserve(entry.target); } }), { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }); sections.forEach(section => observer.observe(section)); return () => observer.disconnect(); }, [selector]); return null; }


