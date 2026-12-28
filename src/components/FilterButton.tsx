/* Nút lọc bo tròn, chọn thì tô xanh */
export function FilterButton(props: React.ComponentProps<"button">) {
  return <button type="button" {...props} className="min-h-[46px] cursor-pointer rounded-full border-2 border-solid border-la bg-white px-5 py-0 font-site text-[16px] leading-[normal] font-bold text-la hover:bg-[#edf3ea] aria-pressed:bg-la aria-pressed:text-white" />;
}

export const filterRow = "flex flex-wrap gap-2.5";
