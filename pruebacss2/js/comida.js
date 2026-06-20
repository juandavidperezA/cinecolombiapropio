const btnCargar = document.getElementById('btnCarga');
const contenedor = document.getElementById('contenedorbebidas');
const estado = document.getElementById('estado');
const errorDiv = document.getElementById('error');

let bebidasabiertas = false

async function cargarbebidas(){

    if(bebidasabiertas){
        contenedor.innerHTML= ""
        estado.textContent=""
        bebidasabiertas = false
        return
    }

    contenedor.innerHTML='';
    btnCargar.disabled = true;

    estado.style.display = 'block';
    estado.style.marginTop = '15px';
    estado.style.color = 'red';
    
    estado.textContent = 'Cargando bebidas...';

    

    try{
        const respuesta = await fetch('/js/bebidas.json');

        if(!respuesta.ok){
            throw new Error(`Error al cargar el archivo (${respuesta.status})`);
        }

        const bebidas =await respuesta.json();

        if(!Array.isArray(bebidas) || bebidas.length === 0){
            throw new Error('Error en el formato o No hay bebidas registrados.')
        }

        console.log(bebidas);

        bebidas.forEach(beb =>{
            const tarjeta = document.createElement('div');
            tarjeta.className = 'tarjeta';

            const colordisponible = 
                beb.disponibles >= 40 ? 'disponibles-alto':
                beb.disponibles >=20  ? 'disponibles-medio':
                'disponibles-bajo';

            tarjeta.innerHTML=`
                <img class= "imagenbeb"src="${beb.foto}" alt="${beb.nombre}">
                <div class="info">
                    <h3>Nombre: ${beb.nombre}</h3>
                    <div class="disponibilidad ${colordisponible}">
                        ${beb.disponibles}
                    </div>
                    <div class="carrera">${beb.tipo}</div>
                </div>`;

            contenedor.appendChild(tarjeta);           
        });

        estado.textContent=`Mostrando ${bebidas.length} bebidas `
        bebidasabiertas = true

    }catch(error){
        console.log('Error:'+error);

        errorDiv.textContent = `No fue posible cargar la lista: ${error.message}`;
        errorDiv.classList.remove('oculto');
        errorDiv.classList.add('info');
    }finally{
        btnCargar.disabled = false;
    }
}


const estadoperros = document.getElementById('estadoperros');
const btnCargaperros = document.getElementById('btnCargaperros');
const contenedorperros = document.getElementById('contenedorperros');
const errorperros = document.getElementById('errorperros');

let perroabierto = false

async function cargarperros(){

    if (perroabierto){
        estadoperros.textContent=""
        contenedorperros.innerHTML = ""
        perroabierto = false
        return
    }
    
    contenedorperros.innerHTML=''
    btnCargaperros.disabled= true

    estadoperros.style.display= 'block'
    estadoperros.style.marginTop= '15px'
    estadoperros.style.color= 'red'
    estadoperros.textContent= 'cargando perros...'

    try{
        const respuestas = await fetch('/js/perros.json')

        if(!respuestas.ok){
            throw new Error(`no se encontraron datos (${respuestas.status})`)
        }

        const perros = await respuestas.json()
        
        if(!Array.isArray(perros) || perros.length === 0){
            throw new Error ('no se encuentra ningun perro registrado')
        }

        perros.forEach(perr => {
            const tarjetaa = document.createElement('div');
            tarjetaa.className ='tarjeta';


                const colordisponible = 
                perr.disponibles >= 40 ? 'disponibles-alto':
                perr.disponibles >=20  ? 'disponibles-medio':
                'disponibles-bajo';

                
            tarjetaa.innerHTML=`
                <img class= "imagenbeb" src="${perr.foto}" alt="${perr.nombre}">
                <div class="info">
                    <h3>Nombre: ${perr.nombre}</h3>
                    <div class="disponibilidad ${colordisponible}">
                        ${perr.disponibles}
                    </div>
                    <div class="carrera"><strong>Ingredientes: </strong>${perr.ingredientes}</div>
                </div>`;

            contenedorperros.appendChild(tarjetaa);  
        })

        estadoperros.textContent=`mostrando: ${perros.length} perros`
        perroabierto= true

    }catch(error){

        errorperros.textContent = `No fue posible cargar la lista: ${error.message}`;
        errorperros.classList.remove('oculto');
        errorperros.classList.add('info');
    }finally{
        btnCargaperros.disabled = false;
    }
}

const btnCargacrispetas = document.getElementById('btnCargacrispetas')
const estadocrispeta = document.getElementById('estadocrispeta')
const contenedorcrispetas = document.getElementById('contenedorcrispetas')
const errorcrispetas = document.getElementById('errorcrispetas')

let crispetasabiertas = false

async function cargarcrispetas() {
    if(crispetasabiertas){
        contenedorcrispetas.innerText = ""
        estadocrispeta.textContent=""
        crispetasabiertas = false
        return
    }
    contenedorcrispetas.innerHTML= ""
    
    btnCargacrispetas.disabled= true

    estadocrispeta.style.display= 'block'
    estadocrispeta.style.marginTop= '15px'
    estadocrispeta.style.color= 'red'
    estadocrispeta.textContent= 'cargando crispetas...'

    try{
        const respuestass= await fetch('/js/crispetas.json')
        
        if(!respuestass){
            throw new Error (`no se encontraron datos (${respuestass.status})`)
        }

        const crispetas = await respuestass.json()

        if(!Array.isArray(crispetas) || crispetas.length === 0 ){
            throw new Error ('no se encuentra ningun perro registrado')
    }

    crispetas.forEach(cris => {

        const tarjetaaa = document.createElement('div');
            tarjetaaa.className ='tarjeta';


                const colordisponible = 
                cris.disponibles >= 40 ? 'disponibles-alto':
                cris.disponibles >=20  ? 'disponibles-medio':
                'disponibles-bajo';

                
            tarjetaaa.innerHTML=`
                <img class= "imagenbeb" src="${cris.foto}" alt="${cris.nombre}">
                <div class="info">
                    <h3>Nombre: ${cris.nombre}</h3>
                    <div class="disponibilidad ${colordisponible}">
                        ${cris.disponibles}
                    </div>
                    <div class="carrera"><strong>Ingredientes: </strong>${cris.ingredientes}</div>
                </div>`;

            contenedorcrispetas.appendChild(tarjetaaa);  
    })
    
        estadocrispeta.textContent=`mostrando: ${crispetas.length} crispetas`
        crispetasabiertas= true

    }catch(error){

        errorcrispetas.textContent = `No fue posible cargar la lista: ${error.message}`;
        errorcrispetas.classList.remove('oculto');
        errorcrispetas.classList.add('info');
    }finally{
        btnCargacrispetas.disabled = false;
    }

}

btnCargacrispetas.addEventListener("click", cargarcrispetas)
btnCargaperros.addEventListener('click', cargarperros)
btnCargar.addEventListener('click',cargarbebidas);