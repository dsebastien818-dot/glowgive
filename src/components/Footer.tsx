"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-light border-t border-surface-border">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="font-display text-2xl font-bold">
              <span className="text-ink-dark">Glow</span>
              <span className="text-gradient">Give</span>
            </Link>
            <p className="mt-3 text-sm text-ink-muted max-w-sm">
              Making every donation count. Your generosity creates ripples of positive change around the world.
            </p>
            {/* Social */}
            <div className="flex gap-3 mt-5">
              <a href="https://www.facebook.com/profile.php?id=61597109641699" target="_blank" rel="noopener noreferrer" aria-label="GlowGive on Facebook" className="w-10 h-10 rounded-full bg-surface-white border border-surface-border flex items-center justify-center text-ink-light hover:text-[#1877F2] hover:border-[#1877F2]/40 transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a href="https://www.instagram.com/glowgivehelp/" target="_blank" rel="noopener noreferrer" aria-label="GlowGive on Instagram" className="w-10 h-10 rounded-full bg-surface-white border border-surface-border flex items-center justify-center text-ink-light hover:text-accent-violet hover:border-accent-violet/40 transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-ink-dark mb-4">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/causes" className="text-ink-muted hover:text-accent-cyan transition-colors">Browse Causes</Link></li>
              <li><Link href="/how-it-works" className="text-ink-muted hover:text-accent-cyan transition-colors">How It Works</Link></li>
              <li><Link href="/about" className="text-ink-muted hover:text-accent-cyan transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-ink-muted hover:text-accent-cyan transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-ink-dark mb-4">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/privacy" className="text-ink-muted hover:text-accent-cyan transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-ink-muted hover:text-accent-cyan transition-colors">Terms of Use</Link></li>
              <li><Link href="/cookies" className="text-ink-muted hover:text-accent-cyan transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-surface-border text-center">
          <p className="text-sm text-ink-light">
            © {new Date().getFullYear()} GlowGive. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
