const products = [
  { id: 1, name: "Laptop", price: 900 },
  { id: 2, name: "Phone", price: 500 },
  { id: 3, name: "Tablet", price: 300 },
];

const result = products
  .filter(product => product.price >= 500)
  .map(product => product.name);

console.log(result);
