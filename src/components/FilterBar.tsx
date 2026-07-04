import { categories, type Category } from '../data/menu'

interface FilterBarProps {
  active: Category
  onChange: (category: Category) => void
}

export default function FilterBar({ active, onChange }: FilterBarProps) {
  return (
    <div className="sticky top-0 z-10 bg-[#faf7f2] border-b border-[#e8dfd0] px-4 py-3">
      <div className="flex gap-2 overflow-x-auto scrollbar-hide max-w-2xl mx-auto">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onChange(cat.id)}
            className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              active === cat.id
                ? 'bg-[#c0392b] text-white shadow-sm'
                : 'bg-white text-[#4a3728] border border-[#e8dfd0] hover:border-[#c0392b] hover:text-[#c0392b]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  )
}
