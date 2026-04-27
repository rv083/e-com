export type Category = {
  id: number;
  title: string;
  image: string;
};

export type Product = {
  id: number;
  title: string;
  price: string;
  image: string;
  badge?: string;
};

export type PromoBanner = {
  id: number;
  title: string;
  subtitle: string;
  buttonText: string;
  image: string;
};
