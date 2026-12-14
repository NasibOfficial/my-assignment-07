export interface Icategory {
  id: number;
  nameBn: string;
  slug: string;
  description: string;
  icon: string;
}
export interface IProduct {
  
    id: number;
    slug: string;
    nameBn: string;
    category: string;
    categoryNameBn: string;
    categoryIcon: string;
    unit: string;
    image: string;
    today: number;
    yesterday: number;
    lastWeek: number;
    lastMonth: number;
    change: {
      dir: "up",
      pct: number
    },
    markets: 
      {
        market: string,
        division: string,
        min: number,
        max: number,
      }[]
    
}
