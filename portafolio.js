//=========================================
// MENSAJE DE BIENVENIDA
//=========================================

window.onload = function(){

    alert("¡Bienvenido/a a mi Portafolio Personal!");

}
//=========================================
// VALIDAR FORMULARIO
//=========================================

const formulario = document.getElementById("formContacto");

formulario.addEventListener("submit",function(event){

    event.preventDefault();

    let nombre=document.getElementById("nombre").value.trim();

    let correo=document.getElementById("correo").value.trim();

    let mensaje=document.getElementById("mensaje").value.trim();

    if(nombre=="" || correo=="" || mensaje==""){

        alert("Complete todos los campos.");

        return;

    }

    if(!correo.includes("@")){

        alert("Ingrese un correo válido.");

        return;

    }

    alert("Mensaje enviado correctamente.");

    formulario.reset();

});
//=========================================
// BOTÓN VOLVER ARRIBA
//=========================================

const botonArriba=document.getElementById("btnArriba");

window.addEventListener("scroll",()=>{

    if(window.scrollY>300){

        botonArriba.style.display="flex";

    }

    else{

        botonArriba.style.display="none";

    }

});

botonArriba.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
//============================
// MODO OSCURO
//============================

const botonModo = document.getElementById("modoOscuro");

if (botonModo) {

    botonModo.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

    });

}
