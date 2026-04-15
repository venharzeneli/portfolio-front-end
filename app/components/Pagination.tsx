import React from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

type PaginationProps = {
  totalPages: number;
  currentPage: number;
  onChangePage: (page: number) => void;
};

const Pagination = ({
  totalPages,
  currentPage,
  onChangePage,
}: PaginationProps) => {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
      <button
        onClick={() => currentPage > 1 && onChangePage(currentPage - 1)}
        disabled={currentPage === 1}
        className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 ${
          currentPage === 1
            ? "cursor-not-allowed border-white/10 bg-white/5 text-slate-500 opacity-40"
            : "cursor-pointer border-white/10 bg-white/5 text-slate-300 hover:-translate-y-1 hover:bg-white/10 hover:text-white"
        }`}
      >
        <FaChevronLeft />
      </button>

      {Array.from({ length: totalPages }, (_, idx) => {
        const page = idx + 1;
        const isActive = currentPage === page;

        return (
          <button
            key={page}
            onClick={() => onChangePage(page)}
            className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border text-sm font-semibold transition-all duration-300 ${
              isActive
                ? "border-blue-400/40 bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-[0_10px_25px_rgba(99,102,241,0.35)]"
                : "border-white/10 bg-white/5 text-slate-300 hover:-translate-y-1 hover:bg-white/10 hover:text-white"
            }`}
          >
            {page}
          </button>
        );
      })}

      <button
        onClick={() =>
          currentPage < totalPages && onChangePage(currentPage + 1)
        }
        disabled={currentPage === totalPages}
        className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 ${
          currentPage === totalPages
            ? "cursor-not-allowed border-white/10 bg-white/5 text-slate-500 opacity-40"
            : "cursor-pointer border-white/10 bg-white/5 text-slate-300 hover:-translate-y-1 hover:bg-white/10 hover:text-white"
        }`}
      >
        <FaChevronRight />
      </button>
    </div>
  );
};

export default Pagination;
