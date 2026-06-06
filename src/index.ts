import server from "./server";
import colors from "colors";

//Inicializador Servidor
const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(colors.blue.bold(`Servidor corriendo en el puerto: ${PORT}`));
});
