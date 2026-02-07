// components/Header.tsx
export default function Header() {
  return (
    <header className="w-full bg-gray-900 text-white text-sm px-4 py-2 flex justify-between items-center">
      
      {/* Left Side: Social Icons (SVG) */}
      <div className="flex items-center gap-4">
        {/* Facebook */}
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noreferrer"
          className="hover:text-blue-500 transition-colors"
          aria-label="Facebook"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2.3V12h2.3V9.8c0-2.3 1.4-3.6 3.5-3.6 1 0 2 .2 2 .2v2.2h-1.1c-1.1 0-1.5.7-1.5 1.4V12h2.6l-.4 2.9h-2.2v7A10 10 0 0 0 22 12z" />
          </svg>
        </a>

        {/* LinkedIn */}
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noreferrer"
          className="hover:text-blue-400 transition-colors"
          aria-label="LinkedIn"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 8h5v16H0V8zm7.5 0h4.8v2.2h.1c.7-1.3 2.3-2.7 4.8-2.7 5.1 0 6 3.4 6 7.8V24h-5V16c0-1.9 0-4.3-2.6-4.3s-3 2-3 4.1V24h-5V8z"/>
          </svg>
        </a>

        {/* Twitter/X */}
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noreferrer"
          className="hover:text-sky-400 transition-colors"
          aria-label="Twitter"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23.9 4.6c-.9.4-1.8.6-2.8.8 1-.6 1.7-1.5 2.1-2.6-.9.5-2 .9-3.1 1.1A4.7 4.7 0 0 0 16.6 3c-2.6 0-4.7 2.2-4.7 4.8 0 .4 0 .8.1 1.1-3.9-.2-7.4-2.1-9.7-5.1-.4.7-.6 1.5-.6 2.4 0 1.6.8 3.1 2.1 4-.8 0-1.5-.2-2.2-.6v.1c0 2.3 1.6 4.3 3.8 4.7-.4.1-.8.2-1.3.2-.3 0-.6 0-.9-.1.6 2 2.5 3.4 4.7 3.4A9.5 9.5 0 0 1 1 19.5 13.4 13.4 0 0 0 8.3 22c8.7 0 13.4-7.4 13.4-13.8v-.6c.9-.7 1.7-1.5 2.2-2.4z"/>
          </svg>
        </a>
      </div>

      {/* Right Side: Email + Phone */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2">
        <span>info@aiwebsite.com</span>
        <span className="hidden sm:inline">|</span>
        <span>+92 300 1234567</span>
      </div>

    </header>
  );
}
