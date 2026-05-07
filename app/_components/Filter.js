"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";

function Filter() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const activeFilter = searchParams.get("capacity") ?? "all";

  const handleFilter = (filter) => {
    const params = new URLSearchParams(searchParams);
    params.set("capacity", filter);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="boarder border-primary-800 flex">
      <FilterButton
        value="all"
        clickAction={handleFilter}
        currentFilter={activeFilter}
      >
        All Cabins
      </FilterButton>
      <FilterButton
        value="small"
        clickAction={handleFilter}
        currentFilter={activeFilter}
      >
        1&mdash;3 guests
      </FilterButton>
      <FilterButton
        value="medium"
        clickAction={handleFilter}
        currentFilter={activeFilter}
      >
        4&mdash;7 guests
      </FilterButton>
      <FilterButton
        value="large"
        clickAction={handleFilter}
        currentFilter={activeFilter}
      >
        8&mdash;12 guests
      </FilterButton>
    </div>
  );
}

function FilterButton({ value, clickAction, currentFilter, children }) {
  return (
    <button
      className={`px-5 py-2 hover:bg-primary-700 ${currentFilter === value ? "bg-primary-700" : ""}`}
      onClick={() => clickAction(value)}
    >
      {children}
    </button>
  );
}

export default Filter;
