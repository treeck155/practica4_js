// Ejercicio 1
{
  const transacciones = [80.50, -20.00, 150.00, 300.00, 75.00, 250.00, 1000.00];
  let suma = 0;

  for (const monto of transacciones) {
    if (monto > 0 && monto > 100) {
      suma += monto;
      console.log(`Sumado: $${monto.toFixed(2)} | Acumulado: $${suma.toFixed(2)}`);

      if (suma > 500) {
        console.log("Límite de $500.00 superado. Deteniendo iteración.");
        break;
      }
    }
  }

  console.log("Total final:", suma.toFixed(2));
}

// Ejercicio 2
{
  const tickets = ["BUG-401", "FEAT-105", "ADM-002", "INFO-010", "BUG-402"];

  for (const ticket of tickets) {
    const prefijo = ticket.split("-")[0] + "-";

    switch (prefijo) {
      case "BUG-":
        console.log(`${ticket}: Error del sistema.`);
        break;
      case "FEAT-":
        console.log(`${ticket}: Solicitud de nueva funcionalidad.`);
        break;
      case "ADM-":
        console.log(`${ticket}: Tarea administrativa.`);
        break;
      default:
        console.log(`${ticket}: Tipo no reconocido.`);
        break;
    }
  }
}

// Ejercicio 3
{
  let intentos = 0;
  const MAX_INTENTOS = 4;
  let conectado = false;

  do {
    intentos++;
    const probabilidad = Math.random();
    console.log(`Intento ${intentos}/${MAX_INTENTOS} (aleatorio: ${probabilidad.toFixed(2)})`);

    if (probabilidad < 0.2) {
      conectado = true;
      console.log("¡Conexión exitosa!");
    } else {
      console.log("Falló la conexión.");
    }
  } while (!conectado && intentos < MAX_INTENTOS);

  if (!conectado) {
    console.log("No se pudo establecer conexión tras el máximo de intentos.");
  }
}

// Ejercicio 4
{
  const archivosSistema = [
    { nombre: "script.js", read: true, write: true },
    { nombre: "documento.pdf", read: false, write: false },
    { nombre: "manual.pdf", read: true, write: false },
    { nombre: "imagen.jpg", read: true, write: false }
  ];

  for (const archivo of archivosSistema) {
    if (archivo.nombre.endsWith(".pdf") && archivo.read) {
      console.log("Primer PDF legible encontrado:", archivo.nombre);
      break;
    }
  }
}

// Ejercicio 5
{
  const config = {
    PORT: 3000,
    DB_HOST: "prod_db_host",
    LOG_LEVEL: "info",
    DEV_FLAG: true,
    DEV_DB_USER: "dev_user_ignore"
  };

  for (const clave in config) {
    const valor = config[clave];

    if (typeof valor === "string" && !valor.includes("DEV") && !clave.includes("DEV")) {
      console.log(`${clave}: ${valor}`);
    }
  }
}

// Ejercicio 6
{
  const acciones = [
    { type: "carga", success: true, critico: false },
    { type: "calculo", success: false, critico: true },
    { type: "render", success: true, critico: false },
    { type: "envio", success: true, critico: false },
    { type: "auth", success: false, critico: true }
  ];

  let puntuacion = 100;

  for (let i = 0; i < acciones.length; i++) {
    const accion = acciones[i];

    if (accion.critico) {
      puntuacion -= 20;
    } else if (accion.success) {
      puntuacion += 10;
    } else {
      continue;
    }

    if (puntuacion < 50) {
      console.warn(`Advertencia tras "${accion.type}": puntuación por debajo de 50 (${puntuacion} pts).`);
    }
  }

  console.log("Puntuación final:", puntuacion);
}

// Ejercicio 7
{
  const datosFormulario = {
    username: "dev_user",
    email: "user@example.com",
    password: "secure_password123",
    age: 25,
    role: "admin"
  };

  for (const campo in datosFormulario) {
    const valor = datosFormulario[campo];

    if (campo === "password") {
      console.log(`${campo}: [oculto]`);
    } else if (campo === "age" && valor < 18) {
      console.log(`Validación detenida: ${campo} (${valor}) es menor a 18.`);
      break;
    } else {
      console.log(`${campo}: ${valor}`);
    }
  }
}