import { useState } from 'react'
import type { MenuItem } from '../data/menu'

interface MenuCardProps {
  item: MenuItem
}

function formatPrice(price: number) {
  return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function ImageFallback({ name }: { name: string }) {
  return (
    <div className="w-full h-full flex items-center justify-center bg-[#c0392b] px-4">
      <span className="text-white text-sm font-semibold text-center leading-snug">
        {name}
      </span>
    </div>
  )
}

export default function MenuCard({ item }: MenuCardProps) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <article className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#f0e8dd] flex flex-col">
      <div className="aspect-[4/3] overflow-hidden bg-[#1a0a00]">
        {imgFailed ? (
          <ImageFallback name={item.name} />
        ) : (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-[#1a0a00] font-semibold text-base leading-snug mb-1">
          {item.name}
        </h3>
        <p className="text-[#7a6555] text-sm leading-relaxed flex-1">
          {item.description}
        </p>
        <p className="text-[#c0392b] font-bold text-lg mt-3">
          {formatPrice(item.price)}
        </p>
      </div>
    </article>
  )
}
