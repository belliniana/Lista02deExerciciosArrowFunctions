const usuarios = [
  "User",
  "Admin",
  "Visitante"
];

const existeAdmin =
  usuarios.some(
    usuario =>
      usuario === "Admin"
  );

console.log(existeAdmin);