    const correo = document.getElementById("correo")
    const contraseña = document.getElementById("contraseña")
    const resultado = document.getElementById("resultado")
    const loginbtn = document.getElementById("loginbtn")
    const loginform = document.getElementById("loginform")
    const estado = document.getElementById("estado")

    
    const basededatos= {
        correo: "jerry1234@gmail.com",
        contraseña: "Contraseña12!"
    }

    function validarusuario(correo){
        return new Promise ((resolve, reject)=>{
            setTimeout(()=>{
 
                const formatoValido =
                    /^[a-zA-Z0-9._%+-]+@(gmail|hotmail)\.com$/.test(correo);

            if(!formatoValido){
                reject("Debe ser un correo Gmail o Hotmail válido");
            }else if(correo !== basededatos.correo){
                reject("El correo ingresado está incorrecto");
            }else{
                resolve("Correo válido");
            }
            }, 1000)
        })
    }

    function validarcontraseña (contraseña){
        return new Promise((resolve, reject)=>{
            setTimeout(()=>{
                const segura = contraseña.length >= 8 &&
                               /[A-Z]/.test(contraseña) &&
                               /[0-9]/.test(contraseña) &&
                               /[!"#$%.]/.test(contraseña)
                if(contraseña !== basededatos.contraseña){
                    reject("contraseñas incorrecta");
                }else if (!segura){
                    reject ('la clave debe tener al menos 8 caracteres, una mayuscula, un numero y un simbolo')
                }else 
                    resolve("contraseña correcta")
            },1000);
        })
    }

    loginform.addEventListener("submit", (e)=>{
        e.preventDefault();

        resultado.className= "";
        resultado.textContent="";
        estado.textContent="";

    const correoingresado = document.getElementById("correo").value.trim();
    const contraseñaingresado = document.getElementById("contraseña").value.trim();

    if(!contraseñaingresado || !correoingresado){
        resultado.className="error"
        resultado.textContent= "todos los campos son obligatorios";
        estado.textContent="vuelve a intentarlo"
        return;
    }

    estado.textContent= "verificando credenciales"

Promise.all([
    validarusuario(correoingresado),
    validarcontraseña(contraseñaingresado)
]).then (([rescorreo, rescontraseña])=>{
    resultado.className="succes"
    resultado.textContent=`${rescontraseña} | ${rescorreo}`
    estado.textContent= "bienvenido"
    estado.className="succes"

        setTimeout(()=>{
        window.location.href = "./index.html";
        },1000)

}).catch((error)=>{
    resultado.className="error"
    resultado.textContent=error
    estado.textContent="error en el inicio de sesion"
    estado.className= "error"
})
})