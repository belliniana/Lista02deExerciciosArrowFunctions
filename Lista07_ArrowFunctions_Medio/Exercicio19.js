const numeros = [
  10,
  20,
  30
];

const todosPositivos =
  numeros.every(
    numero => numero > 0
  );

console.log(todosPositivos);