function imprimir(mensaje) {
    document.getElementById("resultado").innerHTML += mensaje + "<br>";
}

// -----------------------------
// 3. Provocar un error e imprimir su mensaje
// -----------------------------
try {
    let a = variableInexistente; // ReferenceError
} catch (e) {
    console.log("Ejercicio 3 -> Error:", e.message);
}


// -----------------------------
// 4. Generar un SyntaxError con JSON.parse
// -----------------------------
try {
    JSON.parse("{nombre: 'Juan'}"); // JSON inválido
} catch (e) {
    console.log("Ejercicio 4 -> Nombre:", e.name);
    console.log("Ejercicio 4 -> Mensaje:", e.message);
}


// -----------------------------
// 5. Provocar error en console.log
// -----------------------------
try {
    console.log(variableQueNoExiste); // ReferenceError
} catch (e) {
    console.log("Ejercicio 5 -> falló");
} finally {
    console.log("Ejercicio 5 -> siempre se ejecuta");
}


// -----------------------------
// 6. validarEdad(edad)
// -----------------------------
function validarEdad(edad) {
    try {
        if (isNaN(edad) || edad < 0) {
            throw new Error("Edad inválida");
        }
        console.log("Edad válida:", edad);
    } catch (e) {
        console.log("Ejercicio 6 ->", e.message);
    }
}

validarEdad(-10);
validarEdad("hola");


// -----------------------------
// 7. Verificar TypeError con instanceof
// -----------------------------
try {
    let x = null;
    x.nombre; // TypeError
} catch (e) {
    if (e instanceof TypeError) {
        console.log("Ejercicio 7 -> Es un TypeError:", e.message);
    } else {
        console.log("Ejercicio 7 -> Otro error:", e.message);
    }
}


// -----------------------------
// 8. Propagación de errores entre funciones
// -----------------------------

function nivel2() {
    try {
        x = y; // y no está definida -> ReferenceError
    } catch (e) {
        console.log("Nivel 2 atrapó el error:", e.message);
        throw e; // vuelve a lanzar
    }
}

function nivel1() {
    try {
        nivel2();
    } catch (e) {
        console.log("Nivel 1 recibió el error:", e.message);
        throw e;
    }
}

try {
    nivel1();
} catch (e) {
    console.log("ERROR FINAL capturado en el nivel superior:", e.message);
}


// -----------------------------
// 9. cargarMensaje(callback)
// -----------------------------
function cargarMensaje(callback) {
    setTimeout(() => {
        callback("Mensaje cargado");
    }, 1000);
}

cargarMensaje(msg => console.log("Ejercicio 9 ->", msg));


// -----------------------------
// 10. cargarUsuario(callback)
// -----------------------------
function cargarUsuario(callback) {
    const tiempo = Math.floor(Math.random() * (1500 - 800 + 1)) + 800;

    setTimeout(() => {
        const usuario = {
            id: 1,
            nombre: "Juancito"
        };
        callback(usuario);
    }, tiempo);
}

cargarUsuario(user =>
    console.log(`Ejercicio 10 -> Usuario cargado: ${user.nombre} (ID: ${user.id})`)
);


// -----------------------------
// 11. dividirAsync
// -----------------------------
function dividirAsync(a, b, callback) {
    setTimeout(() => {
        if (b === 0) {
            callback(new Error("No se puede dividir entre cero"), null);
        } else {
            callback(null, a / b);
        }
    }, 1500);
}

dividirAsync(10, 2, (err, res) => {
    if (err) console.log("Ejercicio 11 ->", err.message);
    else console.log("Ejercicio 11 -> Resultado:", res);
});

dividirAsync(10, 0, (err, res) => {
    if (err) console.log("Ejercicio 11 ->", err.message);
});


// -----------------------------
// 12. procesarLista
// -----------------------------
function procesarLista(lista, callbackFinal) {
    let procesados = 0;

    lista.forEach(num => {
        console.log("Procesando...");

        const tiempo = Math.floor(Math.random() * (1500 - 500 + 1)) + 500;

        setTimeout(() => {
            procesados++;

            if (procesados === lista.length) {
                callbackFinal("Proceso completado");
            }
        }, tiempo);
    });
}

procesarLista([1, 2, 3, 4], msg => {
    console.log("Ejercicio 12 ->", msg);
});

// -----------------------------
// 13. cargarMensaje(promesa)
// -----------------------------

function cargarMensajePromesa() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Mensaje cargado (promesa)");
        }, 1000);
    });
}

cargarMensajePromesa().then(msg => imprimir("13 -> " + msg));

// -----------------------------
// 14. cargarUsuario(promesa)
// -----------------------------

function cargarUsuarioPromesa() {
    return new Promise((resolve) => {
        const tiempo = Math.floor(Math.random() * (1500 - 800 + 1)) + 800;

        setTimeout(() => {
            resolve({
                id: 1,
                nombre: "Juancito"
            });
        }, tiempo);
    });
}

cargarUsuarioPromesa()
    .then(user => imprimir(`14 -> Usuario: ${user.nombre} (ID: ${user.id})`));

// -----------------------------
// 15. dividirAsync(promesa)
// -----------------------------

function dividirAsyncPromesa(a, b) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (b === 0) {
                reject(new Error("No se puede dividir entre cero"));
            } else {
                resolve(a / b);
            }
        }, 1500);
    });
}

dividirAsyncPromesa(10, 2)
    .then(res => imprimir("15 -> Resultado: " + res))
    .catch(err => imprimir("15 -> Error: " + err.message));

dividirAsyncPromesa(10, 0)
    .then(res => imprimir("15 -> Resultado: " + res))
    .catch(err => imprimir("15 -> Error: " + err.message));


// -----------------------------
// 16. procesarLista(promesa)
// -----------------------------

function procesarListaPromesa(lista) {
    const promesas = lista.map(num => {
        return new Promise(resolve => {
            imprimir(`Procesando ${num}...`);

            const tiempo = Math.floor(Math.random() * (1500 - 500 + 1)) + 500;

            setTimeout(() => {
                resolve();
            }, tiempo);
        });
    });

    // Cuando todas terminan:
    return Promise.all(promesas)
        .then(() => "Proceso completado (promesa)");
}

procesarListaPromesa([1, 2, 3, 4])
    .then(msg => imprimir("16 -> " + msg));


// -----------------------------
// 17. cargarMensaje(async/await)
// -----------------------------

function cargarMensajePromesa() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Mensaje cargado (async/await)"), 1000);
    });
}

async function ejercicio17() {
    const msg = await cargarMensajePromesa();
    imprimir("17 -> " + msg);
}

ejercicio17();

// -----------------------------
// 18. cargarUsuario(async/await)
// -----------------------------

function cargarUsuarioPromesa() {
    return new Promise(resolve => {
        const tiempo = Math.floor(Math.random() * (1500 - 800 + 1)) + 800;

        setTimeout(() => {
            resolve({ id: 1, nombre: "Juancito" });
        }, tiempo);
    });
}

async function ejercicio18() {
    const user = await cargarUsuarioPromesa();
    imprimir(`18 -> Usuario: ${user.nombre} (ID: ${user.id})`);
}

ejercicio18();

// -----------------------------
// 19. dividirAsync(async/await)
// -----------------------------

function dividirAsyncPromesa(a, b) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (b === 0) reject(new Error("No se puede dividir entre cero"));
            else resolve(a / b);
        }, 1500);
    });
}

async function ejercicio19() {
    try {
        const resultado = await dividirAsyncPromesa(10, 2);
        imprimir("19 -> Resultado: " + resultado);
    } catch (e) {
        imprimir("19 -> Error: " + e.message);
    }

    try {
        const resultado2 = await dividirAsyncPromesa(10, 0);
        imprimir("19 -> Resultado: " + resultado2);
    } catch (e) {
        imprimir("19 -> Error: " + e.message);
    }
}

ejercicio19();

// -----------------------------
// 20. procesarLista(async/await)
// -----------------------------

function procesarListaPromesa(lista) {
    const promesas = lista.map(num => {
        return new Promise(resolve => {
            imprimir("Procesando " + num + "...");

            const tiempo = Math.floor(Math.random() * (1500 - 500 + 1)) + 500;

            setTimeout(() => resolve(), tiempo);
        });
    });

    return Promise.all(promesas).then(() => "Proceso completado (async/await)");
}

async function ejercicio20() {
    const msg = await procesarListaPromesa([1, 2, 3, 4]);
    imprimir("20 -> " + msg);
}

ejercicio20();