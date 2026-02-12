export interface Product {
  id: number;
  name: string;
  price: number;
quantity: number;
  description: string;   
 specs: {
    processor: string;
    ram: string;
    storage: string;
    display: string;
    graphics: string;
    weight: string;
    battery: string;
    os: string;
  };
  category: string;

  image: string;

}
 