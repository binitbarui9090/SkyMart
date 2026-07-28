import React from "react";
import { CiSearch } from "react-icons/ci";
import { RxCross2 } from "react-icons/rx";

/**
 * Design notes
 * ------------
 * Sits on paper-colored pages, so the bar itself is white with a hairline
 * border to lift off the background. Selects and the search field share
 * one visual language on desktop. Active filters render as small
 * removable chips in the brand-soft violet, echoing the eyebrow badge
 * from the hero.
 */

const SearchFilterBar = ({
  search,
  setSearch,
  categoryFilter,
  setCategoryFilter,
  categories,
  FeaturedFilter,
  setFeaturedFilter,
  featured,
  clearPopUP,
  setClearPopUP,
  showFilter,
}) => {
  return (
    <div className="mb-8 sm:mb-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        {/* search */}
        <div className="flex w-full items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 shadow-[0_10px_24px_-18px_rgba(19,19,22,0.4)] sm:w-[240px] focus-within:border-[var(--brand)]/50 transition-colors">
          <CiSearch className="shrink-0 text-lg text-[var(--muted)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--muted)]/70 focus:outline-none"
          />
        </div>

        {/* selects */}
        <div className="flex flex-wrap gap-3">
          <div className="relative">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="appearance-none rounded-full border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-4 pr-9 text-sm capitalize text-[var(--ink)] shadow-[0_10px_24px_-18px_rgba(19,19,22,0.4)] focus:outline-none focus:ring-1 focus:ring-[var(--brand)]/40 cursor-pointer"
            >
              {categories.map((cat, i) => (
                <option className="capitalize" key={i} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[var(--muted)]">
              ▾
            </span>
          </div>

          <div className="relative">
            <select
              value={FeaturedFilter}
              onChange={(e) => setFeaturedFilter(e.target.value)}
              className="appearance-none rounded-full border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-4 pr-9 text-sm capitalize text-[var(--ink)] shadow-[0_10px_24px_-18px_rgba(19,19,22,0.4)] focus:outline-none focus:ring-1 focus:ring-[var(--brand)]/40 cursor-pointer"
            >
              {featured.map((feat, i) => (
                <option key={i} value={feat}>
                  {feat}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[var(--muted)]">
              ▾
            </span>
          </div>

          {clearPopUP && (
            <button
              onClick={() => {
                setClearPopUP(false);
                setCategoryFilter("");
                setSearch("");
                setFeaturedFilter("");
              }}
              className="flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--muted)] shadow-[0_10px_24px_-18px_rgba(19,19,22,0.4)] transition-colors hover:bg-[var(--ink)] hover:text-white cursor-pointer"
            >
              <RxCross2 />
              Clear
            </button>
          )}
        </div>
      </div>

      {/* active filter chips */}
      {showFilter && (
        <div className="mt-3 flex flex-wrap justify-end gap-2">
          {search && (
            <span className="rounded-full bg-[var(--brand-soft)] px-3 py-1 text-xs capitalize text-[var(--brand-dark)]">
              {search}
            </span>
          )}
          {categoryFilter && (
            <span className="rounded-full bg-[var(--brand-soft)] px-3 py-1 text-xs capitalize text-[var(--brand-dark)]">
              {categoryFilter}
            </span>
          )}
          {FeaturedFilter && (
            <span className="rounded-full bg-[var(--brand-soft)] px-3 py-1 text-xs capitalize text-[var(--brand-dark)]">
              {FeaturedFilter}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchFilterBar;
