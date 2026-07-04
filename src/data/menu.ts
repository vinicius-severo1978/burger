export type Category = 'todos' | 'hamburgueres' | 'bebidas' | 'sobremesas'

export interface MenuItem {
  id: number
  name: string
  description: string
  price: number
  category: Exclude<Category, 'todos'>
  image: string
}

export const categories: { id: Category; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'hamburgueres', label: 'Hambúrgueres' },
  { id: 'bebidas', label: 'Bebidas' },
  { id: 'sobremesas', label: 'Sobremesas' },
]

export const menuItems: MenuItem[] = [
  {
    id: 1,
    name: 'X-Burger Clássico',
    description: 'Pão brioche, hambúrguer 150g, queijo, alface e tomate.',
    price: 25,
    category: 'hamburgueres',
    // unsplash.com/photos/OCHMcVOWRAU
    image: 'https://images.unsplash.com/photo-1508737027454-e6454ef45afd?w=600&h=400&fit=crop',
  },
  {
    id: 2,
    name: 'X-Bacon Duplo',
    description: 'Pão brioche, dois hambúrgueres 120g, queijo cheddar e bacon crocante.',
    price: 35,
    category: 'hamburgueres',
    // unsplash.com/photos/sc5sTPMrVfk
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop',
  },
  {
    id: 3,
    name: 'X-Salada Especial',
    description: 'Pão integral, hambúrguer 150g, queijo, alface, tomate, cebola roxa e picles.',
    price: 28,
    category: 'hamburgueres',
    // unsplash.com/photos/jh5XyK4Rr3Y
    image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=600&h=400&fit=crop',
  },
  {
    id: 4,
    name: 'Veggie Burger',
    description: 'Pão brioche, hambúrguer de grão-de-bico, queijo vegano e rúcula.',
    price: 30,
    category: 'hamburgueres',
    // unsplash.com/photos/qykfT-rb69Q
    image: 'https://images.unsplash.com/photo-1621947637944-5fe5e7f4198a?w=600&h=400&fit=crop',
  },
  {
    id: 5,
    name: 'Coca-Cola Lata 350ml',
    description: 'Refrigerante gelado.',
    price: 7,
    category: 'bebidas',
    // unsplash.com/photos/wQFmDhrvVSs
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&h=400&fit=crop',
  },
  {
    id: 6,
    name: 'Suco Natural de Laranja 500ml',
    description: 'Suco natural feito na hora.',
    price: 12,
    category: 'bebidas',
    // unsplash.com/photos/kkrXVKK-jhg
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600&h=400&fit=crop',
  },
  {
    id: 7,
    name: 'Cerveja Artesanal IPA 500ml',
    description: 'Cerveja artesanal estilo India Pale Ale.',
    price: 18,
    category: 'bebidas',
    // unsplash.com/photos/Lq1rOaigDoY
    image: 'https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=600&h=400&fit=crop',
  },
  {
    id: 8,
    name: 'Brownie com Sorvete',
    description: 'Brownie de chocolate quente com sorvete de baunilha.',
    price: 18,
    category: 'sobremesas',
    image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=600&h=400&fit=crop',
  },
  {
    id: 9,
    name: 'Milkshake de Ovomaltine 400ml',
    description: 'Milkshake cremoso com Ovomaltine.',
    price: 16,
    category: 'sobremesas',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=400&fit=crop',
  },
]
