export interface ProductSpec {
  motorPower: string;
  maxHeight: string;
  output: string;
  cylinder: string;
  hopper: string;
  weight: string;
  dimension: string;
  concreteGrade: string;
}

export interface Product {
  id: string;
  nameKey: string;
  name: string;
  category: 'small' | 'medium' | 'electric' | 'diesel';
  specs: ProductSpec;
  image: string;
}

export const products: Product[] = [
  {
    id: 'mini-pump-30',
    nameKey: 'Mini Concrete Pump HBT30',
    name: 'Mini Concrete Pump HBT30',
    category: 'small',
    specs: {
      motorPower: '30 kW',
      maxHeight: '120 m',
      output: '30 m³/h',
      cylinder: '140 mm',
      hopper: '0.4 m³',
      weight: '1,800 kg',
      dimension: '3200×1500×1600 mm',
      concreteGrade: 'C30',
    },
    image: '/images/products/mini-pump.png',
  },
  {
    id: 'stationary-pump-80',
    nameKey: 'Stationary Pump HBT80',
    name: 'Large Displacement Stationary Pump HBT80',
    category: 'medium',
    specs: {
      motorPower: '110 kW',
      maxHeight: '200 m',
      output: '80 m³/h',
      cylinder: '200 mm',
      hopper: '0.8 m³',
      weight: '5,500 kg',
      dimension: '5800×2100×2200 mm',
      concreteGrade: 'C50',
    },
    image: '/images/products/stationary-pump.png',
  },
  {
    id: 'diesel-pump-60',
    nameKey: 'Diesel Concrete Pump HBT60D',
    name: 'Diesel Concrete Pump HBT60D',
    category: 'diesel',
    specs: {
      motorPower: '95 kW (Diesel)',
      maxHeight: '180 m',
      output: '60 m³/h',
      cylinder: '180 mm',
      hopper: '0.6 m³',
      weight: '4,800 kg',
      dimension: '5200×1900×2000 mm',
      concreteGrade: 'C40',
    },
    image: '/images/products/diesel-pump.png',
  },
  {
    id: 'electric-pump-40',
    nameKey: 'Electric Concrete Pump HBT40E',
    name: 'Electric Concrete Pump HBT40E',
    category: 'electric',
    specs: {
      motorPower: '45 kW',
      maxHeight: '150 m',
      output: '40 m³/h',
      cylinder: '160 mm',
      hopper: '0.5 m³',
      weight: '2,800 kg',
      dimension: '4200×1700×1800 mm',
      concreteGrade: 'C35',
    },
    image: '/images/products/electric-pump.png',
  },
];

export const coreProducts = products.slice(0, 4);

export const productCategories = [
  { key: 'small', labelKey: 'products_small' },
  { key: 'medium', labelKey: 'products_medium' },
  { key: 'electric', labelKey: 'products_electric' },
  { key: 'diesel', labelKey: 'products_diesel' },
] as const;

export function getProductsByCategory(category: Product['category']): Product[] {
  return products.filter((p) => p.category === category);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
