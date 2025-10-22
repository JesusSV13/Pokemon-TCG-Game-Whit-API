function sistemaJuego(){

    mostrarPantallaCarga();

    setTimeout(() => {
        firstPeackSystem(firstPeack());
    }, 2000);

        obtencionInformacionApi()


}

// ********* BLOQUE DE OBTENCION DE INFORMACION DE UNA API *********

function obtencionInformacionApi(){
    const URL = "https://pokeapi.co/api/v2/pokemon/?limit=151"

    let pokemons = []; //ARRAY POKEMONS API

    fetch(URL)
    .then(response => response.json())
    .then(data => {
        console.log(data);

        let promesas = [];

        for (let i = 0; i < data.results.length; i++) {
            let pokemon = data.results[i];

            let promesa = fetch(pokemon.url)
            .then(response => response.json())
            .then(informacion => {
                pokemons.push({
                    nombre: informacion.name,
                    experiencia_base: informacion.base_experience,
                    imagen: informacion.sprites.front_default,
                    tipo: informacion.types.map(typeInfo => typeInfo.type.name)
                });
            });

            promesas.push(promesa);
        }

        Promise.all(promesas).then(()=> {
            crearCartas(pokemons);
        });

    })
    .catch(err => console.log(err));
}
//*****************************************************************************************



// ********* BLOQUE DE MANEJO DE DATOS DE LA API *********
function crearCartas(listaPokemonsDatos){

    let deckJugador = document.querySelector("#tableroPlayer");

    for (let i = 0; i < 5; i++){
       let carta = document.createElement("div");
       carta.classList.add("card");
       carta.draggable = true;
       carta.ondragstart = function (event){ drag(event);};

       let randIndex = Math.floor(Math.random() * listaPokemonsDatos.length);
       let pokemonRand = listaPokemonsDatos[randIndex];

        carta.style.backgroundColor = "transparent";

       switch (pokemonRand.tipo[0]){
           case "fire":
               carta.style.backgroundImage = "url(\"GIFS/FondoTipoFuego.gif\")";
               carta.style.backgroundSize = "140px";
               break;

           case "water":
               carta.style.backgroundImage = "url(\"GIFS/FondoTipoAgua.gif\")";
               break;

           case "grass":
               carta.style.backgroundImage = "url(\"GIFS/FondoTipoPlanta.jpg\")";
               carta.style.backgroundSize = "450px";
               carta.style.backgroundPosition = "bottom";
               break;

           case "fighting":
               carta.style.backgroundImage = "url(\"GIFS/FondoTipoLucha.png\")";
               break;

           case "ground" || "rock":
               carta.style.backgroundImage = "url(\"GIFS/FondoTipoTierra.png\")";
               carta.style.backgroundSize = "cover";
               carta.style.backgroundPosition = "bottom";
               break;
       }

       carta.id = pokemonRand.nombre;

       let bloqueXp = document.createElement("div");
       bloqueXp.classList.add("block_Xp");
       bloqueXp.innerHTML = pokemonRand.experiencia_base;


       let imagen = document.createElement("img");
       imagen.src = pokemonRand.imagen;

       let nombre = document.createElement("div");
       nombre.classList.add("name");
       nombre.innerText = pokemonRand.nombre;

       carta.appendChild(bloqueXp);
       carta.appendChild(imagen);
       carta.appendChild(nombre);

       deckJugador.appendChild(carta);
    }

    let deckMaquina = document.querySelector("#tableroMachine");

    for (let i = 0; i < 5; i++){
        let carta = document.createElement("div");
        carta.classList.add("card");

        let randIndex = Math.floor(Math.random() * listaPokemonsDatos.length);
        let pokemonRand = listaPokemonsDatos[randIndex];

        carta.id = pokemonRand.nombre;

        carta.style.backgroundColor = "transparent";

        switch (pokemonRand.tipo[0]){
            case "fire":
                carta.style.backgroundImage = "url(\"GIFS/FondoTipoFuego.gif\")";
                carta.style.backgroundSize = "140px";
                break;

            case "water":
                carta.style.backgroundImage = "url(\"GIFS/FondoTipoAgua.gif\")";
                break;

            case "grass":
                carta.style.backgroundImage = "url(\"GIFS/FondoTipoPlanta.jpg\")";
                carta.style.backgroundSize = "350px";
                carta.style.backgroundPosition = "-200px -100px";
                break;

            case "fighting":
                carta.style.backgroundImage = "url(\"GIFS/FondoTipoLucha.png\")";
                break;

            case "ground" || "rock":
                carta.style.backgroundImage = "url(\"GIFS/FondoTipoTierra.png\")";
                carta.style.backgroundSize = "cover";
                carta.style.backgroundPosition = "bottom";
                break;
        }

        let bloqueXp = document.createElement("div");
        bloqueXp.classList.add("block_Xp");
        bloqueXp.innerHTML = pokemonRand.experiencia_base;


        let imagen = document.createElement("img");
        imagen.src = pokemonRand.imagen;

        let nombre = document.createElement("div");
        nombre.classList.add("name");
        nombre.innerText = pokemonRand.nombre;

        carta.appendChild(bloqueXp);
        carta.appendChild(imagen);
        carta.appendChild(nombre);

        deckMaquina.appendChild(carta);
    }
}
//*****************************************************************************************



// ********* BLOQUE DEL SISTEMA DE JUEGO Y DECISIONES *********

function firstPeack(){
    let options = ["Player", "Machine"];

    let opcionRand = Math.floor(Math.random() * options.length);

    let pantallaInfo = document.createElement("div");
    pantallaInfo.id = "pantallaInfo";

    let mensajeJugador = document.createElement("div");
    mensajeJugador.id = "bloqueMensajeJugador";
    pantallaInfo.appendChild(mensajeJugador);

    let pantallaDatos = document.createElement("div");
    pantallaDatos.id = "imagenPantallaInfo";
    pantallaInfo.appendChild(pantallaDatos);

    let imagenTrainer = document.createElement("img");

    if (options[opcionRand] == "Player") {
        imagenTrainer.src = "GIFS/TrainerEnemi1.gif";
        pantallaDatos.appendChild(imagenTrainer);

        mensajeJugador.innerHTML = "COMIENZA JUGADOR";

        pantallaInfo.style.backgroundColor = "black";
        pantallaInfo.style.color = "#56dc6c";

    } else {
        imagenTrainer.src = "GIFS/TrainerEnemi2.gif";
        pantallaDatos.appendChild(imagenTrainer);

        mensajeJugador.innerHTML = "COMIENZA ENTRENADOR";

        pantallaInfo.style.backgroundColor = "black";
        pantallaInfo.style.color = "red";
    }

    let body = document.querySelector("#structure");

    pantallaInfo.classList.add("fade-in");
    body.appendChild(pantallaInfo);

    setTimeout(() => {
        if(pantallaInfo){
            pantallaInfo.classList.remove("fade-in");
            pantallaInfo.classList.add("fade-out");
        }
    }, 3000);

    setTimeout(() => {pantallaInfo.remove()}, 3500);

    return options[opcionRand];
}

let rounds = 1;

function firstPeackSystem(fistPeack) {

    if(fistPeack == "Machine"){
        setTimeout(() => {
            peackMachine();
        }, 5000)

    } if (fistPeack == "Player"){
        let deckPlayer = document.querySelector("#tableroPlayer");
        deckPlayer.classList.remove("disabled");
    }

    rounds++;
}


function victoriVerification(){

    let cartaJugador = document.querySelector("#jugadaPlayer .card");
    let cartaMaquina = document.querySelector("#jugadaMachine .card");

    if (cartaJugador && cartaMaquina) {

        console.log("contiene cartas");
        let xpCartaJugadro = parseInt(cartaJugador.querySelector(".block_Xp").innerHTML);
        let xpCartaMachine = parseInt(cartaMaquina.querySelector(".block_Xp").innerHTML);

        console.log(xpCartaJugadro);
        console.log(xpCartaMachine);

        let puntosSumados = 0;
        if(xpCartaJugadro > xpCartaMachine){
            let puntosJugador = document.querySelector("#totalPlayer");
            puntosSumados = parseInt(puntosJugador.innerHTML) + 100;

            puntosJugador.innerHTML = puntosSumados;

            cartaJugador.remove();

            let cartasGnadorasJugador = document.querySelector("#victori_Cards_Player");
            cartasGnadorasJugador.appendChild(cartaJugador.cloneNode(true));

        } else {
            let puntosMachine = document.querySelector("#totalMachine");
            puntosSumados = parseInt(puntosMachine.innerHTML) + 100;

            puntosMachine.innerHTML = puntosSumados;

            cartaMaquina.remove();
            let cartasGnadoresMachine = document.querySelector("#victori_Cards_Machine");
            cartasGnadoresMachine.appendChild(cartaMaquina.cloneNode(true));
        }

        setTimeout(() => {

            cartaJugador.remove();
            cartaMaquina.remove();
        }, 2000);


    } else console.log("Aun no estan todas las cartas");

}

function peackMachine(){
    let deck = document.querySelectorAll("#tableroMachine .card");

    let slot_Card_Played = document.querySelector("#jugadaMachine");
    slot_Card_Played.innerHTML = '';

    let randIndex = Math.floor(Math.random() * deck.length);

    let card_Selected = deck[randIndex];
    card_Selected.parentElement.removeChild(card_Selected);

    slot_Card_Played.appendChild(deck[randIndex]);


    let deckPlayer = document.querySelector("#tableroPlayer");
    if (deckPlayer.classList.contains("disabled")) deckPlayer.classList.remove("disabled");

    victoriVerification();

}


function mostrarPantallaCarga(){
    let pantallaCarga = document.createElement("div");
    pantallaCarga.id = "pantallaCarga";

    let gif = document.createElement("img");
    gif.src = "GIFS/pikachuRun.gif";

    pantallaCarga.appendChild(gif);

    let body = document.querySelector("#structure");

    body.appendChild(pantallaCarga);

    setTimeout(() => {
        pantallaCarga.remove();
    } , 1800)
}

//*****************************************************************************************




// ********* DRAG AND DROP PLAYER *********

//Permite arrastrar sobre un área
function allowDrop(event) {
    event.preventDefault();
}

//Inicia el arrastre
function drag(event) {
    event.dataTransfer.setData("text", event.target.id); // Guardar el ID del elemento
}

//Maneja el soltar
function drop(event) {
    //LIMPIO EL BLOQUE DE LA CARTA JUGADA
    document.querySelector("#jugadaPlayer").innerHTML = "";

    event.preventDefault();
    const data = event.dataTransfer.getData("text");
    const draggedElement = document.getElementById(data);
    event.target.appendChild(draggedElement); // Mover el elemento al nuevo contenedor


    //OBTENGO LA INFORMACION DE LA CARTA DEL JUGADOR
    let cartaJugada = document.querySelector(".card")


    //FUNCIONES PARA EL JUEGO
    let cartaJugadaMachine = document.querySelector("#jugadaMachine .card");
    if (!cartaJugadaMachine) {
        setTimeout(() => {
            peackMachine();
        }, 1000);
    }

    victoriVerification();
}
//*****************************************************************************************
