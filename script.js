/*=====================================
            ELEMENTOS
=====================================*/

const gift = document.getElementById("gift");
const lid = document.querySelector(".lid");
const bow = document.querySelector(".bow");

const story = document.getElementById("story");
const storyImage = document.getElementById("storyImage");
const storyText = document.getElementById("storyText");

const letter = document.getElementById("letter");
const envelope = document.getElementById("envelope");
const cover = document.querySelector(".cover");
const paper = document.querySelector(".letterPaper");
const heartSeal = document.querySelector(".heartSeal");
const continueText = document.getElementById("continue");

const music = document.getElementById("music");

/*=====================================
            CONFIGURACIÓN
=====================================*/

const MAX_CLICKS = 8;

let clicks = 0;

let indice = 0;

/*=====================================
            REGALO
=====================================*/

gift.addEventListener("click", abrirPasoRegalo);

function abrirPasoRegalo(){

    clicks++;

    vibrar();

    animarRegalo();

    crearDestello();

    moverTapa();

}

/*=====================================
        VIBRACIÓN
=====================================*/

function vibrar(){

    if(navigator.vibrate){

        navigator.vibrate(40);

    }

}

/*=====================================
      SACUDIDA DEL REGALO
=====================================*/

function animarRegalo(){

    gift.animate([

        {transform:"translateX(0)"},

        {transform:"translateX(-8px) rotate(-3deg)"},

        {transform:"translateX(8px) rotate(3deg)"},

        {transform:"translateX(0)"}

    ],{

        duration:250

    });

    bow.animate([

        {transform:"translateX(-50%) translateY(0)"},

        {transform:"translateX(-50%) translateY(-10px)"},

        {transform:"translateX(-50%) translateY(0)"}

    ],{

        duration:300

    });

}

/*=====================================
            DESTELLOS
=====================================*/

function crearDestello(){

    const spark=document.createElement("div");

    spark.className="spark";

    spark.style.left=Math.random()*160+"px";

    spark.style.top=Math.random()*120+"px";

    gift.appendChild(spark);

    setTimeout(()=>{

        spark.remove();

    },600);

}

/*=====================================
            TAPA
=====================================*/

function moverTapa(){

    switch(clicks){

        case 2:

            lid.style.transform="rotate(-4deg)";

        break;

        case 3:

            lid.style.transform="rotate(5deg)";

        break;

        case 4:

            lid.style.transform="rotate(-8deg)";

        break;

        case 5:

            lid.style.transformOrigin="left center";

            lid.style.transform="rotate(-18deg)";

        break;

        case 6:

            lid.style.transform="rotate(-35deg)";

        break;

        case 7:

            lid.style.transform="rotate(-55deg)";

        break;

        case MAX_CLICKS:

            abrirRegalo();

        break;

    }

}

/*=====================================
        ABRIR REGALO
=====================================*/

function abrirRegalo(){

    gift.style.pointerEvents="none";

    lid.style.transition="1s";

    lid.style.transformOrigin="left center";

    lid.style.transform="rotate(-120deg) translateY(-20px)";

    document.body.classList.add("flash");

    music.volume=.35;

    music.play().catch(()=>{});

    setTimeout(()=>{

        iniciarHistoria();

    },1300);

}

/*=====================================
            HISTORIA
=====================================*/

const fotos = [

    "assets/img/foto1.jpg",
    "assets/img/foto2.jpg",
    "assets/img/foto3.jpg",
    "assets/img/foto4.jpg",
    "assets/img/foto5.jpg",
    "assets/img/foto6.jpg",
    "assets/img/foto7.jpg",
    "assets/img/foto8.jpg"

];

const textos = [

"Hay personas que llegan a nuestra vida sin avisar... y terminan cambiándola para siempre.",

"Cada momento contigo se ha convertido en uno de mis recuerdos favoritos.",

"Gracias por cada sonrisa, por cada abrazo y por hacer que incluso los días comunes sean especiales.",

"Contigo aprendí que el amor está en los pequeños detalles, en las miradas y en los momentos compartidos.",

"No necesito un día especial para recordarte cuánto te amo, pero hoy es la oportunidad perfecta para decírtelo una vez más.",

"Quiero seguir creando recuerdos contigo, descubriendo nuevos lugares y escribiendo juntos esta historia.",

"Eres una de las mejores cosas que me han pasado, y agradezco cada instante a tu lado.",

"Feliz Día de la Novia ❤️"

];

/*=====================================
        INICIAR HISTORIA
=====================================*/

function iniciarHistoria(){

    document.getElementById("welcome").style.display="none";

    story.classList.remove("hidden");

    setTimeout(()=>{

        story.classList.add("show");

    },80);

    indice=0;

    mostrarFoto();

}

/*=====================================
        MOSTRAR FOTO
=====================================*/

function mostrarFoto(){

    storyImage.style.opacity="0";

    storyText.innerHTML="";

    setTimeout(()=>{

        storyImage.src=fotos[indice];

        storyImage.style.animation="none";

        void storyImage.offsetWidth;

        storyImage.style.animation="kenburns 8s linear forwards";

        storyImage.style.opacity="1";

        escribirTexto(
            storyText,
            textos[indice]
        );

    },600);

    // Desvanecer antes del cambio

    setTimeout(()=>{

        storyImage.style.opacity="0";

        storyText.style.opacity="0";

    },6200);

    // Siguiente foto

    setTimeout(()=>{

        indice++;

        storyText.style.opacity="1";

        if(indice<fotos.length){

            mostrarFoto();

        }else{

            mostrarCarta();

        }

    },7000);

}

/*=====================================
      EFECTO MÁQUINA DE ESCRIBIR
=====================================*/

function escribirTexto(elemento,texto){

    elemento.innerHTML="";

    let i=0;

    const velocidad=38;

    const timer=setInterval(()=>{

        elemento.innerHTML+=texto.charAt(i);

        i++;

        if(i>=texto.length){

            clearInterval(timer);

        }

    },velocidad);

}

/*=====================================
            CARTA
=====================================*/

function mostrarCarta(){

    // Oculta la historia
    story.classList.remove("show");

    setTimeout(()=>{

        story.classList.add("hidden");

        // Muestra el sobre
        letter.classList.remove("hidden");

        letter.classList.add("show");

    },800);

}

/*=====================================
        ABRIR SOBRE
=====================================*/

envelope.addEventListener("click", abrirSobre);

function abrirSobre(){

    // Evita abrirlo dos veces
    if(envelope.dataset.opened) return;

    envelope.dataset.opened = true;

    /* Abrir tapa */

    cover.style.transform = "rotateX(-180deg)";

    /* Desaparece el corazón */

    heartSeal.animate([

        {
            transform:"translate(-50%,-50%) scale(1)",
            opacity:1
        },

        {
            transform:"translate(-50%,-50%) scale(.2)",
            opacity:0
        }

    ],{

        duration:500,
        fill:"forwards"

    });

    /* Sacar carta */

    setTimeout(()=>{

        paper.style.opacity="1";

        paper.style.transform="translate(-50%,-50%)";

        escribirCarta();

    },900);

}

/*=====================================
        ESCRIBIR CARTA
=====================================*/

function escribirCarta(){

const mensaje=`Mi amor ❤️

Hoy no quería darte solamente un regalo...

Quería regalarte un pequeño recuerdo de todo lo bonito que hemos vivido.

Gracias por cada sonrisa.

Gracias por cada abrazo.

Gracias por hacerme sentir que encontré a la persona correcta.

Cada fotografía que acabas de ver representa un momento que guardaré siempre en mi corazón.

Deseo que esta historia continúe por muchos años más.

Que sigamos creando recuerdos.

Que sigamos riendo.

Que sigamos soñando juntos.

Y que, sin importar lo que venga, siempre podamos caminar tomados de la mano.

Feliz Día de la Novia.

Te amo muchísimo. ❤️`;

    escribirTexto(

        document.getElementById("letterText"),

        mensaje

    );

    setTimeout(()=>{

        continueText.style.opacity="1";

    },9000);

}

/*=====================================
    CONTINUAR AL FINAL
=====================================*/

paper.addEventListener("click",()=>{

    if(!envelope.dataset.opened) return;

    mostrarFinal();

});

/*=====================================
            ESCENA FINAL
=====================================*/

const finalScene = document.getElementById("finalScene");
const starsCanvas = document.getElementById("stars");
const ctx = starsCanvas.getContext("2d");

let estrellas = [];

/*=====================================
        MOSTRAR FINAL
=====================================*/

function mostrarFinal(){

    // Ocultar carta
    letter.classList.remove("show");

    setTimeout(()=>{

        letter.classList.add("hidden");

        finalScene.classList.remove("hidden");

        setTimeout(()=>{

            finalScene.classList.add("show");

        },50);

        crearEstrellas();

        iniciarCorazones();

        lanzarConfeti();

    },700);

}

/*=====================================
        ESTRELLAS
=====================================*/

function crearEstrellas(){

    starsCanvas.width = window.innerWidth;
    starsCanvas.height = window.innerHeight;

    estrellas = [];

    for(let i=0;i<180;i++){

        estrellas.push({

            x:Math.random()*starsCanvas.width,

            y:Math.random()*starsCanvas.height,

            r:Math.random()*2.3,

            a:Math.random(),

            v:(Math.random()*0.02)+0.005

        });

    }

    animarEstrellas();

}

function animarEstrellas(){

    ctx.clearRect(
        0,
        0,
        starsCanvas.width,
        starsCanvas.height
    );

    estrellas.forEach(e=>{

        e.a+=e.v;

        if(e.a>1 || e.a<0){

            e.v*=-1;

        }

        ctx.beginPath();

        ctx.arc(
            e.x,
            e.y,
            e.r,
            0,
            Math.PI*2
        );

        ctx.fillStyle=`rgba(255,255,255,${e.a})`;

        ctx.fill();

    });

    requestAnimationFrame(animarEstrellas);

}

/*=====================================
        CORAZONES
=====================================*/

function iniciarCorazones(){

    setInterval(()=>{

        const heart=document.createElement("div");

        heart.className="heart";

        heart.innerHTML="❤️";

        heart.style.left=Math.random()*100+"vw";

        heart.style.fontSize=
            (20+Math.random()*22)+"px";

        heart.style.animationDuration=
            (5+Math.random()*4)+"s";

        document
            .getElementById("hearts")
            .appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },9000);

    },450);

}

/*=====================================
        CONFETI
=====================================*/

function lanzarConfeti(){

    const canvas=document.getElementById("confettiCanvas");

    const c=canvas.getContext("2d");

    canvas.width=window.innerWidth;

    canvas.height=window.innerHeight;

    const piezas=[];

    for(let i=0;i<180;i++){

        piezas.push({

            x:Math.random()*canvas.width,

            y:-Math.random()*canvas.height,

            w:4+Math.random()*6,

            h:8+Math.random()*12,

            dy:2+Math.random()*4,

            dx:(Math.random()-0.5)*2,

            color:[
                "#FFD700",
                "#FF4D6D",
                "#FFFFFF",
                "#F7C948",
                "#FF8FAB"
            ][Math.floor(Math.random()*5)]

        });

    }

setTimeout(()=>{

    const frase = document.getElementById("lastPhrase");

    frase.style.opacity="1";

    frase.style.transform="translateY(0)";

},8000);
  
    function animar(){

        c.clearRect(0,0,canvas.width,canvas.height);

        piezas.forEach(p=>{

            p.y+=p.dy;

            p.x+=p.dx;

            c.fillStyle=p.color;

            c.fillRect(
                p.x,
                p.y,
                p.w,
                p.h
            );

        });

        requestAnimationFrame(animar);

    }

    animar();

}

/*=====================================
        RESPONSIVE
=====================================*/

window.addEventListener("resize",()=>{

    starsCanvas.width=window.innerWidth;

    starsCanvas.height=window.innerHeight;

});

/*=====================================
        PARTÍCULAS DE FONDO
=====================================*/

const particles = document.getElementById("particles");

function crearParticula(){

    const p=document.createElement("div");

    p.style.position="absolute";
    p.style.width=(2+Math.random()*5)+"px";
    p.style.height=p.style.width;

    p.style.borderRadius="50%";

    p.style.background="rgba(255,215,0,.7)";

    p.style.left=Math.random()*100+"vw";
    p.style.top="105vh";

    p.style.opacity=Math.random();

    p.style.pointerEvents="none";

    p.style.transition="none";

    particles.appendChild(p);

    let y=window.innerHeight+50;

    const velocidad=0.5+Math.random()*1.5;

    const mover=setInterval(()=>{

        y-=velocidad;

        p.style.transform=`translateY(${y-window.innerHeight}px)`;

        if(y<-100){

            clearInterval(mover);

            p.remove();

        }

    },16);

}

setInterval(crearParticula,450);

/*=====================================
        LATIDO MENSAJE FINAL
=====================================*/

const tituloFinal=document.querySelector("#finalMessage h1");

if(tituloFinal){

    setInterval(()=>{

        tituloFinal.animate([

            {
                transform:"scale(1)"
            },

            {
                transform:"scale(1.08)"
            },

            {
                transform:"scale(1)"
            }

        ],{

            duration:1200

        });

    },1800);

}

/*=====================================
        DESVANECER MÚSICA
=====================================*/

function detenerMusica(){

    let volumen=music.volume;

    const fade=setInterval(()=>{

        volumen-=0.02;

        if(volumen<=0){

            music.pause();

            clearInterval(fade);

        }

        music.volume=Math.max(volumen,0);

    },120);

}

/*=====================================
    VIBRACIÓN ESCENA FINAL
=====================================*/

function vibracionFinal(){

    if(navigator.vibrate){

        navigator.vibrate([120,80,120]);

    }

}

/*=====================================
    DESTELLO AL ABRIR SOBRE
=====================================*/

function brilloSobre(){

    envelope.animate([

        {
            boxShadow:"0 0 0 rgba(255,215,0,0)"
        },

        {
            boxShadow:"0 0 60px rgba(255,215,0,.8)"
        },

        {
            boxShadow:"0 0 0 rgba(255,215,0,0)"
        }

    ],{

        duration:900

    });

}

/*=====================================
        EFECTO REGALO
=====================================*/

setInterval(()=>{

    if(clicks<MAX_CLICKS){

        gift.animate([

            {
                transform:"translateY(0)"
            },

            {
                transform:"translateY(-5px)"
            },

            {
                transform:"translateY(0)"
            }

        ],{

            duration:2000

        });

    }

},2500);

/*=====================================
    INTEGRAR EFECTOS
=====================================*/

const mostrarFinalOriginal=mostrarFinal;

mostrarFinal=function(){

    vibracionFinal();

    mostrarFinalOriginal();

}

const abrirSobreOriginal=abrirSobre;

abrirSobre=function(){

    brilloSobre();

    abrirSobreOriginal();

}

/*=====================================
        FIN DEL PROYECTO
=====================================*/

console.log(
"%cProyecto terminado ❤️",
"color:#FFD700;font-size:18px;font-weight:bold;"
);