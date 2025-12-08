import React from "react";

type SortOption = {
  label: string;
  value: string;
};

interface NewsListingCardProps {
  title: string;
  sortOptions: SortOption[];
  selectedValue: string;
  onSortChange: (value: string) => void;
}

const NewsListingCard: React.FC<NewsListingCardProps> = ({
  title,
  sortOptions,
  selectedValue,
  onSortChange,
}) => {
  return (
    <div className="flex items-center justify-between mb-10">
      <h2 className="text-3xl font-semibold">{title}</h2>

      <select
        value={selectedValue}
        onChange={(e) => onSortChange(e.target.value)}
        className="border rounded-md px-4 py-2 text-sm"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default NewsListingCard;
