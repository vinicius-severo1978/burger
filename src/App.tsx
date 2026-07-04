import { useState } from 'react'
import { menuItems, type Category } from './data/menu'
import Header from './components/Header'
import FilterBar from './components/FilterBar'
import MenuGrid from './components/MenuGrid'
import Footer from './components/Footer'

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('todos')

  const filtered =
    activeCategory === 'todos'
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory)

  return (
    <div className="min-h-screen bg-[#faf7f2] flex flex-col">
      <Header />
      <FilterBar active={activeCategory} onChange={setActiveCategory} />
      <main className="flex-1 px-4 py-8 max-w-2xl mx-auto w-full lg:max-w-5xl">
        <MenuGrid items={filtered} />
      </main>
      <Footer />
    </div>
  )
}
