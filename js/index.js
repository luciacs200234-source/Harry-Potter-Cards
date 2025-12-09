const container = document.getElementById('gridContainer')

let gallery = []

fetch('https://hp-api.onrender.com/api/characters')
    .then(response => response.json())
    .then(data => {
        data.forEach(character => {
            const miElemento = document.createElement('div')
            miElemento.classList.add('character-card', character.house)
            miElemento.innerHTML = `
                <img src="${character.image}" alt="${character.name}" class="potter__image">
                <h4>${character.name}</h4>
                <p>${character.house}</p>
                <span></span>
            `
            container.appendChild(miElemento)
        });
    })
    .catch(error => console.error(error))

/*
Pasos para crear un elemento en JavaScript:

    1. Creamos el elemento dentro de una variable. 
        - const miElemento =  document.createElement('div')
    2. Estilizo el elemento, le doy todos los parámetros que necesite.
        - miElemento.classList.add('potter-card')
    3. Dar contenido al nuevo elemento.
        - miElemento.innerHTML = `<img src="${data.image}" alt="" class="potter__image">`
        - `` --> template string: puedes agregar bloques de javascript dentro del propio string.
    4. Asignar este elemento hijo al contenedor que le corresponda y lo muestre en la web. Adjuntamos la etiqueta nueva que hemos creado al contenedor. 
        - container.appendChild(miElemento) // escribo directamente porque le estoy dando una variable, no un string, sino iría entre comillas.

*/