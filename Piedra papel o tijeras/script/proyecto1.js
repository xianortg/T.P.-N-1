const opciones = ["piedra", "papel", "tijera"];

let jugadaUsuario = prompt(
  "Elegí tu jugada: piedra, papel o tijera"
).toLowerCase();

if (!opciones.includes(jugadaUsuario)) {
  console.log("Jugada inválida. Por favor elegí piedra, papel o tijera.");
} else {
  let indiceCompu = Math.floor(Math.random() * 3);
  let jugadaCompu = opciones[indiceCompu];

  console.log(`Tu jugada: ${jugadaUsuario}`);
  console.log(`Jugada de la compu: ${jugadaCompu}`);

  if (jugadaUsuario === jugadaCompu) {
    console.log("Empate");
  } else if (
    (jugadaUsuario === "piedra" && jugadaCompu === "tijera") ||
    (jugadaUsuario === "papel" && jugadaCompu === "piedra") ||
    (jugadaUsuario === "tijera" && jugadaCompu === "papel")
  ) {
    console.log("¡Ganaste!");
  } else {
    console.log("Perdiste");
  }
}
