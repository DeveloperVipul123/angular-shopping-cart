        
import { Product } from '../models/product';

export const PRODUCTS: Product[] = [
 {
  id: 1,
  name: 'ASUS VivoBook 15',
  price: 52000,
  quantity: 1,
  category: 'ASUS',
  image: 'https://m.media-amazon.com/images/I/61CVKTNbMQL._SX679_.jpg',
  description: 'Sleek everyday laptop for students and office work.',
  specs: {
    processor: 'Intel Core i5 12th Gen',
    ram: '8GB DDR4',
    storage: '512GB SSD',
    display: '15.6" FHD IPS',
    graphics: 'Intel Iris Xe',
    weight: '1.7 kg',
    battery: '6 Hours',
    os: 'Windows 11'
  }
},
{
  id: 2,
  name: 'ASUS ROG Strix G15',
  price: 95000,
  quantity: 1,
  category: 'ASUS',
  image: 'https://m.media-amazon.com/images/I/8174YnTefkL._SX679_.jpg',
  description: 'High performance RGB gaming laptop.',
  specs: {
    processor: 'AMD Ryzen 7 6800H',
    ram: '16GB DDR5',
    storage: '1TB SSD',
    display: '15.6" 144Hz FHD',
    graphics: 'NVIDIA RTX 3060 6GB',
    weight: '2.3 kg',
    battery: '5 Hours',
    os: 'Windows 11'
  }
},
{
  id: 3,
  name: 'Lenovo IdeaPad Slim 3',
  price: 48000,
  quantity: 1,
  category: 'Lenovo',
  image: 'https://m.media-amazon.com/images/I/81leoJuYYaL._SX679_.jpg',
  description: 'Lightweight laptop for daily tasks.',
  specs: {
    processor: 'Intel Core i3 12th Gen',
    ram: '8GB DDR4',
    storage: '512GB SSD',
    display: '14" FHD',
    graphics: 'Intel UHD',
    weight: '1.6 kg',
    battery: '7 Hours',
    os: 'Windows 11'
  }
},
{
  id: 4,
  name: 'Lenovo Legion 5',
  price: 105000,
  quantity: 1,
  category: 'Lenovo',
  image: 'https://m.media-amazon.com/images/I/81bFm8boj5L._SX679_.jpg',
  description: 'Gaming beast with superior thermals.',
  specs: {
    processor: 'AMD Ryzen 7 5800H',
    ram: '16GB DDR4',
    storage: '1TB SSD',
    display: '15.6" 165Hz',
    graphics: 'NVIDIA RTX 3060',
    weight: '2.4 kg',
    battery: '5 Hours',
    os: 'Windows 11'
  }
},
{
  id: 5,
  name: 'Dell Inspiron 15',
  price: 55000,
  quantity: 1,
  category: 'Dell',
  image: 'https://m.media-amazon.com/images/I/71I4NoKj-oL._SX679_.jpg',
  description: 'Reliable performance for study and work.',
  specs: {
    processor: 'Intel Core i5 11th Gen',
    ram: '8GB DDR4',
    storage: '512GB SSD',
    display: '15.6" FHD',
    graphics: 'Intel UHD',
    weight: '1.8 kg',
    battery: '6 Hours',
    os: 'Windows 11'
  }
},
{
  id: 6,
  name: 'Dell XPS 13',
  price: 125000,
  quantity: 1,
  category: 'Dell',
  image: 'https://m.media-amazon.com/images/I/71tuVkkujsL._SX679_.jpg',
  description: 'Premium ultrabook with InfinityEdge display.',
  specs: {
    processor: 'Intel Core i7 13th Gen',
    ram: '16GB LPDDR5',
    storage: '1TB SSD',
    display: '13.4" 4K UHD+',
    graphics: 'Intel Iris Xe',
    weight: '1.2 kg',
    battery: '10 Hours',
    os: 'Windows 11'
  }
},
{
  id: 7,
  name: 'Apple MacBook Air M2',
  price: 115000,
  quantity: 1,
  category: 'Apple',
  image: 'https://m.media-amazon.com/images/I/615tKndaduL._SX679_.jpg',
  description: 'Ultra thin and efficient Apple silicon laptop.',
  specs: {
    processor: 'Apple M2 Chip',
    ram: '8GB Unified',
    storage: '512GB SSD',
    display: '13.6" Retina',
    graphics: '10-core GPU',
    weight: '1.24 kg',
    battery: '18 Hours',
    os: 'macOS'
  }
},
{
  id: 8,
  name: 'Apple MacBook Pro M3',
  price: 185000,
  quantity: 1,
  category: 'Apple',
  image: 'https://m.media-amazon.com/images/I/61L3QBZ7Q+L._SX679_.jpg',
  description: 'Extreme performance for creators and developers.',
  specs: {
    processor: 'Apple M3 Pro',
    ram: '18GB Unified',
    storage: '1TB SSD',
    display: '14" Liquid Retina XDR',
    graphics: '18-core GPU',
    weight: '1.6 kg',
    battery: '20 Hours',
    os: 'macOS'
  }
},
{
  id: 9,
  name: 'HP Pavilion 14',
  price: 53000,
  quantity: 1,
  category: 'HP',
  image: 'https://m.media-amazon.com/images/I/71+svnkr9GL._SX679_.jpg',
  description: 'Compact stylish laptop for daily usage.',
  specs: {
    processor: 'Intel Core i5 12th Gen',
    ram: '8GB DDR4',
    storage: '512GB SSD',
    display: '14" FHD',
    graphics: 'Intel Iris Xe',
    weight: '1.5 kg',
    battery: '7 Hours',
    os: 'Windows 11'
  }
},
{
  id: 10,
  name: 'HP Omen 16',
  price: 135000,
  quantity: 1,
  category: 'HP',
  image: 'https://m.media-amazon.com/images/I/710as3-Py1L._SX679_.jpg',
  description: 'Large display gaming laptop with strong GPU.',
  specs: {
    processor: 'Intel Core i7 13th Gen',
    ram: '16GB DDR5',
    storage: '1TB SSD',
    display: '16.1" 165Hz',
    graphics: 'NVIDIA RTX 3070',
    weight: '2.5 kg',
    battery: '6 Hours',
    os: 'Windows 11'
  }
},
{
  id: 11,
  name: 'Acer Aspire 7',
  price: 60000,
  quantity: 1,
  category: 'Acer',
  image: 'https://m.media-amazon.com/images/I/51WgXPBL4nL._SX679_.jpg',
  description: 'Minimal design with solid performance.',
  specs: {
    processor: 'AMD Ryzen 5 5500U',
    ram: '8GB DDR4',
    storage: '512GB SSD',
    display: '15.6" FHD',
    graphics: 'GTX 1650',
    weight: '2.1 kg',
    battery: '6 Hours',
    os: 'Windows 11'
  }
},
{
  id: 12,
  name: 'Acer Nitro 5',
  price: 88000,
  quantity: 1,
  category: 'Acer',
  image: 'https://m.media-amazon.com/images/I/71l3rBy8IPL._SX679_.jpg',
  description: 'Aggressive gaming laptop with RGB keyboard.',
  specs: {
    processor: 'Intel Core i7 12th Gen',
    ram: '16GB DDR4',
    storage: '1TB SSD',
    display: '15.6" 144Hz',
    graphics: 'RTX 3050',
    weight: '2.3 kg',
    battery: '5 Hours',
    os: 'Windows 11'
  }
},
{
  id: 13,
  name: 'MSI Modern 14',
  price: 65000,
  quantity: 1,
  category: 'MSI',
  image: 'https://m.media-amazon.com/images/I/71VG3azYMjL._SX679_.jpg',
  description: 'Lightweight laptop for business and students.',
  specs: {
    processor: 'Intel Core i5 12th Gen',
    ram: '8GB DDR4',
    storage: '512GB SSD',
    display: '14" FHD',
    graphics: 'Intel Iris Xe',
    weight: '1.4 kg',
    battery: '8 Hours',
    os: 'Windows 11'
  }
},
{
  id: 14,
  name: 'MSI Katana GF66',
  price: 99000,
  quantity: 1,
  category: 'MSI',
  image: 'https://m.media-amazon.com/images/I/51BzYoJhPkL._SX679_.jpg',
  description: 'Powerful gaming hardware with sharp display.',
  specs: {
    processor: 'Intel Core i7 12th Gen',
    ram: '16GB DDR4',
    storage: '1TB SSD',
    display: '15.6" 144Hz',
    graphics: 'RTX 3060',
    weight: '2.25 kg',
    battery: '5 Hours',
    os: 'Windows 11'
  }
},
{
  id: 15,
  name: 'Samsung Galaxy Book 3',
  price: 72000,
  quantity: 1,
  category: 'Samsung',
  image: 'https://m.media-amazon.com/images/I/61+FX6NPRVL._SX679_.jpg',
  description: 'Elegant and productivity focused laptop.',
  specs: {
    processor: 'Intel Core i5 13th Gen',
    ram: '8GB DDR4',
    storage: '512GB SSD',
    display: '15.6" FHD',
    graphics: 'Intel Iris Xe',
    weight: '1.6 kg',
    battery: '8 Hours',
    os: 'Windows 11'
  }
},
{
  id: 16,
  name: 'Samsung Galaxy Book Pro',
  price: 98000,
  quantity: 1,
  category: 'Samsung',
  image: 'https://m.media-amazon.com/images/I/71aomIqr6eL._SX679_.jpg',
  description: 'Premium AMOLED display ultra-light laptop.',
  specs: {
    processor: 'Intel Core i7 13th Gen',
    ram: '16GB LPDDR5',
    storage: '1TB SSD',
    display: '15.6" AMOLED',
    graphics: 'Intel Iris Xe',
    weight: '1.1 kg',
    battery: '12 Hours',
    os: 'Windows 11'
  }
}
];
