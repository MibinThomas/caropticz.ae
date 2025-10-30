//src/components/admin/payments/SearchBar.jsx
"use client";
import React from "react";
import { HiOutlineSearch } from "react-icons/hi";

function SearchBar() {
  return (
    <section className="mb-6">
      {/* Search */}
      <div className="relative lg:w-2/3 w-[80%]">
        <HiOutlineSearch className="absolute top-2.5 left-3 text-gray-400" />
        <input
          className="w-full pl-10 pr-3 py-2 rounded-md border border-gray-200 shadow-sm focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f] text-[16px]"
          placeholder="Search"
        />
      </div>
    </section>
  );
}

export default SearchBar;
