export const pageStyles = {
  intro: "mx-auto max-w-345 px-6 pb-10 pt-8 md:px-10 md:pt-14",
  toolbar: "flex flex-col gap-3 border-y border-black/10 py-4 md:flex-row md:items-center md:justify-between",
  searchInput: "h-10 w-full rounded-full border border-black/10 bg-white/45 pl-10 pr-4 text-xs outline-none placeholder:text-[#9a9d93] focus:border-[#687950]",
  sortSelect: "h-10 rounded-full border border-black/10 bg-white/45 px-3 text-xs outline-none",
  productGrid: "mx-auto grid max-w-[1380px] grid-cols-1 gap-x-5 gap-y-10 px-6 pb-24 sm:grid-cols-2 md:px-10 lg:grid-cols-3",
  addButton: "absolute bottom-4 right-4 z-20 grid size-12 cursor-pointer place-items-center rounded-full bg-[#171a15] text-white shadow-lg transition-transform hover:scale-105",
} as const;
