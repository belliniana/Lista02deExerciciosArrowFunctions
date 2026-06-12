const precos = [
  50,
  100,
  200
];

const total =
  precos.reduce(
    (acumulador, preco) =>
      acumulador + preco,
    0
  );

console.log(total);