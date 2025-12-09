# JavaScript Object Notion:

    JSON (JavaScript Object Notation) es un formato de intercambio de datos ligero y fácil de leer y escribir. Es utilizado para transmitir datos entre un servidor y un cliente web y almacenar y recuperar datos en BBDD.

### Sintaxis de JSON:

    Se parece a la sintaxis de objetos y arrays en JavaScript, pero con ciertas diferencias.

    [
        {
            "nombre": "Pedro",
            "edad": 20
        },
        {
            "nombre": "Juan",
            "edad": 25
        }
    ]

Utilidades de un JSON:

- Fáciles de leer y escribir.
- Almacena y transmite datos de manera eficiente. 
- Compatibles con casi todos los lenguajes de programación.

### Conversión a JSON:

    Cómo convertir un objeto o array en un JSON para poder compartirlo:

    const alumnos = [
        {
            nombre: 'Pedro',
            edad: 20
        },
        {
            nombre: 'Juan',
            edad: 25
        }
    ];

    const json = JSON.stringify(alumnos);


    En el caso contrario: recibo un JSON y lo quiero convertir en un array de objetos:

    const alumnos = '[{"nombre": "Pedro","edad": 20},{"nombre": "Juan","edad": 25}];''

    const json = JSON.parse(alumnos);

### JSON a archivo:

Para almacenar un JSON en un archivo, lo ideal es automatizarlo, pero para ello es necesario un servidor. 

1. Crea un archivo ".json".
2. Escribe el "JSON" en el archivo.

Si tenemos el archivo .json en los archivos locales o en un servidor, podemos cargarlo en JavaScript listo para usar con el método fetch.

# FETCH:
Enlazar y cargar archivos externos en JavaScript.

Es una API de JavaScript que permite hacer peticiones HTTP a servidores. 

Ejemplo:

    Imagínate que tu JavaScript es un cliente en un restaurante. El cliente tiene hambre, así que pide una pizza (pide datos). En la cocina se encuentran los ingredientes para nuestra pizza (servidor o nuestro archivo .json local). Bien, pues adivina quién es el único que puede ir a la cocina y traer tu pizza... en efecto: el camarero (fetch)

    ¿Cómo funciona Fetch?

    Ahora bien ¿A que la pizza no aparece magicamente en tu mesa? Habitualmente tarda un poco en llegar. Llevando esta analogía a una web, los datos pueden tardar y esto es problematico ya que puede congelar la carga de la página web, así que el camarero tiene algo especial para ti: un ticket de tu pedido, entiendelo como una 'promesa' de que esa pizza llegará en algún momento.

### Escribiendo un fetch:

    fetch('./alumnos.json') 
    // Llamamos al camarero.

        .then(response => response.json()) 
        // Se prepara nuestra pizza.

        .then(data => console.log(data)); 
        // Nos comemos la pizza.


    Si en algún punto del proceso algo falla, podemos decirle que haga "algo" al detectar el problema utilizando 'catch'.

    fetch('./alumnos.json') 
    // Llamamos al camarero.

        .then(response => response.json()) 
        // Se prepara nuestra pizza.

        .then(data => console.log(data)) 
        // Nos comemos la pizza.

        .catch(error => console.log(error)); 
        // Si algo sale mal, nos lo dice.


    Si queremos que además haga algo especial cuando termine con el proceso de fetch, también tenemos la posibilidad de utilizar 'finally'.

    fetch('./alumnos.json') 
    // Llamamos al camarero.

        .then(response => response.json()) 
        // Se prepara nuestra pizza.

        .then(data => console.log(data)); 
        // Nos comemos la pizza.

        .catch(error => console.log(error)); 
        // Si algo sale mal, nos lo dice.

        .finally(data => console.log('Proceso terminado')); 
        // Siempre se ejecuta.

    Formatos modernos:

    async function obtenerDatos() {
        try {
        // 1. Esperamos la respuesta del servidor.
        const respuesta = await fetch('./js/gallery.json');
        
        // 2. Esperamos a que todo se convierta en JSON.
        const datos = await respuesta.json();

        // 3. Listo, lo tenemos todo.
        console.log(datos);
        return datos;

        } catch (error) {
        // Si algo falla...
        console.error("Hubo un error:", error);
        }
    }