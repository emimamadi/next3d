export const pageStyles = {
  panel: "w-full max-w-md rounded-2xl border border-white/10 bg-[#171914] p-7 text-center sm:p-9",
  actions: "mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-center",
  cancelButton: "rounded-full border border-white/15 px-5 py-2.5 text-sm text-[#c5c6bf] transition hover:border-white/30 hover:text-ink",
  logoutButton: "rounded-full bg-acid px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-[#e0ff86] disabled:cursor-wait disabled:opacity-70",
} as const;
