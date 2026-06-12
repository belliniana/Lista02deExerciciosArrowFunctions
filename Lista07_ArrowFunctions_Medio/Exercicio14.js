const precos = [
  100,
  200,
  300
];

const comImposto =
  precos.map(
    preco => preco * 1.15
  );

console.log(comImposto);