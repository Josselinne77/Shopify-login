let intentos = 3;

function Login(){

    let usuario = document.getElementById("user").value;
    let password = document.getElementById("password").value;

    let mensaje = document.getElementById("mensajes");
    let intentoTexto = document.getElementById("intentos");

    // USUARIO Y CONTRASEÑA CORRECTOS
    if(usuario === "admin" && password === "1234"){

        mensaje.innerHTML = "Inicio de sesión exitoso";
        mensaje.style.color = "green";

    }else{

        intentos--;

        mensaje.innerHTML = "Usuario o contraseña incorrectos";
        mensaje.style.color = "red";

        intentoTexto.innerHTML = 
        "Intentos restantes: " + intentos;

        // BLOQUEAR LOGIN
        if(intentos === 0){

            document.getElementById("user").disabled = true;
            document.getElementById("password").disabled = true;

            mensaje.innerHTML = 
            "Cuenta bloqueada";

            document.querySelector("button").disabled = true;
        }
    }
}