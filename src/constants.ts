/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Game {
  id: string;
  title: string;
  image: string;
  minSpecs: string;
  recSpecs: string;
}

export interface Component {
  id: string;
  name: string;
  type: 'CPU' | 'GPU' | 'RAM' | 'Storage';
  brand?: string;
  score: number; // 1-10 performance rating
}

export const GAMES: Game[] = [
  {
    id: 'gta-v',
    title: 'GTA V',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800',
    minSpecs: 'Intel Core 2 Quad Q6600 @ 2.40GHz / AMD Phenom 9850 Quad-Core Processor @ 2.5GHz, 4GB RAM, NVIDIA 9800 GT 1GB / AMD HD 4870 1GB',
    recSpecs: 'Intel Core i5 3470 @ 3.2GHz / AMD X8 FX-8350 @ 4GHz, 8GB RAM, NVIDIA GTX 660 2GB / AMD HD 7870 2GB',
    minScore: 3,
    recScore: 5
  },
  {
    id: 'cyberpunk-2077',
    title: 'Cyberpunk 2077',
    image: 'https://images.unsplash.com/photo-1605898960710-53bc89269550?auto=format&fit=crop&q=80&w=800',
    minSpecs: 'Core i5-3570K / FX-8310, 8GB RAM, GTX 780 / RX 470',
    recSpecs: 'Core i7-4790 / Ryzen 3 3200G, 12GB RAM, GTX 1060 6GB / GTX 1660 Super / RX 590',
    minScore: 6,
    recScore: 8
  },
  {
    id: 'valorant',
    title: 'Valorant',
    image: 'https://images.unsplash.com/photo-1544652478-6653e09f18a2?auto=format&fit=crop&q=80&w=800',
    minSpecs: 'Intel Core 2 Duo E8400 / AMD Athlon 200GE, 4GB RAM, Intel HD 4000 / Radeon R5 200',
    recSpecs: 'Intel i3-4150 / AMD Ryzen 3 1200, 4GB RAM, GeForce GT 730 / Radeon R7 240',
    minScore: 2,
    recScore: 4
  },
];

export const COMPONENTS: Component[] = [
  // CPUs
  { id: 'cpu1', name: 'Intel Core i5-12400F', type: 'CPU', brand: 'Intel', score: 5 },
  { id: 'cpu2', name: 'AMD Ryzen 5 5600X', type: 'CPU', brand: 'AMD', score: 5 },
  { id: 'cpu3', name: 'Intel Core i9-13900K', type: 'CPU', brand: 'Intel', score: 10 },
  { id: 'cpu4', name: 'AMD Ryzen 9 7950X', type: 'CPU', brand: 'AMD', score: 10 },
  // GPUs
  { id: 'gpu1', name: 'NVIDIA RTX 3060', type: 'GPU', brand: 'NVIDIA', score: 5 },
  { id: 'gpu2', name: 'AMD RX 6700 XT', type: 'GPU', brand: 'AMD', score: 6 },
  { id: 'gpu3', name: 'NVIDIA RTX 4090', type: 'GPU', brand: 'NVIDIA', score: 10 },
  { id: 'gpu4', name: 'AMD RX 7900 XTX', type: 'GPU', brand: 'AMD', score: 10 },
  // RAM
  { id: 'ram1', name: '16GB DDR4 3200MHz', type: 'RAM', score: 4 },
  { id: 'ram2', name: '32GB DDR5 6000MHz', type: 'RAM', score: 8 },
  // Storage
  { id: 'st1', name: '1TB NVMe SSD', type: 'Storage', score: 5 },
  { id: 'st2', name: '2TB NVMe SSD', type: 'Storage', score: 7 },
];
