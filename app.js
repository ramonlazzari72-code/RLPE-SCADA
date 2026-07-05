//====================================================
// CONFIGURAÇÃO
//====================================================

const URL_API = "https://script.google.com/macros/s/AKfycby-OvFvQPfG36KcKQ-0jGf6_Gzw1g954g1I2mkf5TJs3MfSvWDDygswM6so0TFbGXst/exec";

const VOLUME_MAXIMO = 10000;
const DISTANCIA_CHEIO = 30;
const DISTANCIA_VAZIO = 200;

//====================================================
// ELEMENTOS
//====================================================

const water = document.getElementById("water");
const nivelEl = document.getElementById("nivel");
const nivelTexto = document.getElementById("nivelTexto");
const distanciaEl = document.getElementById("distancia");
const volumeEl = document.getElementById("volume");
const statusEl = document.getElementById("status");
const led = document.getElementById("led");


//====================================================
// CONFIGURAÇÃO DOS CARDS DE ENTRADAS
//====================================================

const entradas = [

{
numero:1,
titulo:"Bomba 1",
subtitulo:"Recalque para caixa superior",
tipo:"status",
ligada:false,
cor:"#00ff66",
icone:"fa-fan"
},

{
numero:2,
titulo:"Bomba 2",
subtitulo:"Recalque para caixa superior Reserva",
tipo:"status",
ligada:false,
cor:"#00ff66",
icone:"fa-fan"
},

{
numero:3,
titulo:"Boia de nível mínimo",
subtitulo:"Bloqueia ligar bomba",
tipo:"alarme",
ligada:false,
cor:"#ff0000",
icone:"fa-water"
},

{
numero:4,
titulo:"Fora do Automático",
subtitulo:"",
tipo:"status",
ligada:false,
cor:"#e1ff00",
icone:"fa-triangle-exclamation"
},

{
numero:5,
titulo:"Falha acionamento",
subtitulo:"",
tipo:"alarme",
ligada:false,
cor:"#ffee30",
icone:"fa-triangle-exclamation"
},

{
numero:6,
titulo:"Falta de Energia",
subtitulo:"",
tipo:"alarme",
ligada:false,
cor:"#ff3030",
icone:"fa-bolt"
},

{
numero:7,
titulo:"Reserva",
subtitulo:"",
tipo:"alarme",
ligada:false,
cor:"#ffaa00",
icone:"fa-triangle-exclamation"
},

{
numero:8,
titulo:"Reserva",
subtitulo:"",
tipo:"alarme",
ligada:false,
cor:"#888888",
icone:"fa-circle"

}

];

//====================================================
// DESENHA OS CARDS
//====================================================

function montarEntradas(){

let html="";

entradas.forEach(e=>{

let cor;
let texto;

if(e.tipo=="status"){

    if(e.ligada){

        cor=e.cor;
        texto="LIGADO";

    }else{

        cor="#666";
        texto="DESLIGADO";

    }

}else{

    if(e.ligada){

        cor=e.cor;
        texto="ALARME";

    }else{

        cor="#666";
        texto="NORMAL";

    }

}

html+=`

<div class="cardEntrada"
style="
border-color:${cor};
box-shadow:0 0 15px ${cor}55;
">

<div
class="numeroEntrada"
style="
background:${cor}33;
color:${cor};
">

${String(e.numero).padStart(2,"0")}

</div>

<div class="tituloEntrada">

${e.titulo}

</div>

<div class="subtituloEntrada">

${e.subtitulo}

</div>

<div
class="iconeEntrada"
style="color:${cor};">

<i class="fa-solid ${e.icone}"></i>

</div>

<div
class="statusEntrada"
style="
background:${cor}22;
border:1px solid ${cor};
color:${cor};
">

● ${texto}

</div>

</div>

`;

});

document.getElementById("cardsEntradas").innerHTML=html;

}

//====================================================
// ATUALIZA O SCADA
//====================================================

async function atualizarSCADA(){

try{

const resp=await fetch(URL_API+"?t="+Date.now());

const dados=await resp.json();


//==================================
// ENTRADAS
//==================================

for(let i=0;i<8;i++){

    entradas[i].ligada=(dados["I"+(i+1)]==1);

}

montarEntradas();


//==================================
// NÍVEL
//==================================

let nivelAtual=((DISTANCIA_VAZIO-dados.distancia)/(DISTANCIA_VAZIO-DISTANCIA_CHEIO))*100;

nivelAtual=Math.round(Math.max(0,Math.min(100,nivelAtual)));

const distanciaAtual=Number(dados.distancia||0);

water.style.height=nivelAtual+"%";

nivelEl.innerHTML=nivelAtual+"%";

nivelTexto.innerHTML=nivelAtual+"%";

distanciaEl.innerHTML=distanciaAtual.toFixed(1)+" cm";

const litros=Math.round((nivelAtual/100)*VOLUME_MAXIMO);

volumeEl.innerHTML=litros+" L";


//==================================
// STATUS
//==================================

if(nivelAtual<20){

statusEl.innerHTML="NÍVEL CRÍTICO";

}else if(nivelAtual<50){

statusEl.innerHTML="ATENÇÃO";

}else if(nivelAtual<80){

statusEl.innerHTML="NÍVEL NORMAL";

}else{

statusEl.innerHTML="NÍVEL CHEIO";

}

led.classList.remove("offline");

led.classList.add("online");

}catch(erro){

console.log(erro);

statusEl.innerHTML="OFFLINE";

led.classList.remove("online");

led.classList.add("offline");

}

}


//====================================================
// GRÁFICO
//====================================================
 /*
const ctx = document.getElementById("graficoNivel");

const grafico = new Chart(ctx, {

    type: "line",

    data: {

        labels: [],

        datasets: [

            {

                label: "Nível (%)",

                data: [],

                borderColor: "#00d4ff",

                backgroundColor: "rgba(0,212,255,0.2)",

                borderWidth: 3,

                fill: true,

                tension: 0.3

            }

        ]

    },

    options: {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {

            legend: {

                labels: {

                    color: "white"

                }

            }

        },

        scales: {

            x: {

                ticks: {

                    color: "white"

                }

            },

            y: {

                min: 0,

                max: 100,

                ticks: {

                    color: "white"

                }

            }

        }

    }

});

*/

//====================================================
// INICIA
//====================================================

montarEntradas();

atualizarSCADA();

setInterval(atualizarSCADA,2000);