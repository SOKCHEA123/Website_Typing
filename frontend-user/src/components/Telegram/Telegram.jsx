import React from 'react';

const Telegram = () => {
  return (
    <a
      href="https://t.me/TypingCambodia"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Telegram Channel - Typing Cambodia"
      // ដាក់នៅជ្រុងខាងក្រោមស្តាំ (Fixed Corner)
      className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#0088cc] text-white shadow-[0_10px_25px_rgba(0,0,0,0.35)] ring-1 ring-white/25 touch-manipulation select-none transition-[transform,background-color,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:scale-105 hover:bg-[#0077b5] hover:shadow-[0_14px_32px_rgba(0,136,204,0.48)] active:scale-[0.94] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
    >
      {/* Tooltip ពេល Hover */}
      <span className="pointer-events-none absolute right-full mr-3 translate-x-1.5 whitespace-nowrap rounded-lg bg-crimson-900 px-3 py-1.5 font-khmer text-sm text-primary-50 opacity-0 shadow-lg transition-[opacity,transform] duration-200 ease-out group-hover:translate-x-0 group-hover:opacity-100">
        ចូលរួម Telegram
      </span>

      {/* រូបតំណាង Telegram (SVG) */}
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:rotate-6 group-active:scale-90"
      >
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    </a>
  );
};

export default Telegram;