const numeros = [
  5,
  15,
  25,
  55,
  8,
  40
];

const resultado =
  numeros.filter(
    numero =>
      numero > 10 &&
      numero < 50
  );

console.log(resultado);