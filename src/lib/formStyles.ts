export function getInputClass(hasError: boolean) {
  return `mt-2 w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${
    hasError
      ? 'border-[#d86f61] focus:border-[#d86f61] focus:ring-[#d86f61]/15'
      : 'border-[#dce7e3] focus:border-[#d1874a] focus:ring-[#d1874a]/15'
  }`;
}
