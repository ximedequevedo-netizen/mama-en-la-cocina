/* Agregados: tienda Whole Foods y recetas nuevas */
TIENDAS.push(["H","Whole Foods"]);
P.push({k:"paella",s:"H",n:"Paella Vigo (cajas)",t:"c",u:"cajas",ini:2,min:0,step:1});
R.push({id:"paella",n:"Paella Vigo en la arrocera (con camarones si quieren)",e:"🥘",c:["almuerzo"],min:40,ap:"Arrocera y sartén",rinde:"Caja familiar: unas 6 porciones (2 hoy y el resto para congelar)",
 usa:[["paella",1],["bolsas"]],
 ing:["1 caja de paella Vigo (bolsa de arroz amarillo de 12 oz + lata de mariscos de 7 oz)","3 tazas de agua","Para los camarones (opcional): 1/2 taza de camarones pelados, 1 cda de aceite de oliva extra virgen, 1/2 cdta de ajo picado, sal y pimienta","Limón para servir (opcional)","Bolsas o recipientes para congelar lo que sobre"],
 pasos:["Pon en la arrocera la bolsa de arroz amarillo y las 3 tazas de agua. Revuelve.","Programa White Rice (Arroz blanco).","Mientras tanto, si quieres camarones: sartén a fuego medio con el aceite. Camarones y ajo 2-3 min por lado, hasta que estén rosados. Sal y pimienta.","Cuando termine el arroz, abre la lata y échala toda en la arrocera, con su líquido. Revuelve suave.","Tapa y deja 5 min para que se caliente.","Sirve con los camarones encima y limón. Come 2 porciones hoy.","Lo que sobre no lo dejes afuera más de 2 horas. Repártelo en recipientes o bolsas chatas, 2 porciones en cada una: así se enfría más rápido.","Deja enfriar unos 30 min, saca el aire de las bolsas, escribe la fecha y al congelador. Dura hasta 2 meses.","Para comer: pasa al refri la noche anterior, o ponlo directo al microondas, tapado y con un chorrito de agua. Revuelve a la mitad y caliéntalo hasta que esté bien caliente por dentro (165°F si tienen termómetro)."],
 aviso:"El arroz va solo en la arrocera, con la cantidad de agua que dice la caja (3 tazas para la bolsa de 12 oz). Anoten cómo quedó el arroz para ajustar el agua. La lata ya viene cocida: solo hay que calentarla. Contiene mariscos, pescado y soya. Si no van a comer lo que sobra en 1 o 2 días, congélenlo.",
 limpia:"La olla de la arrocera (y una sartén si hacen camarones)."});
/* Compras del 09/12: tocino, papas y papas fritas ya hay */
["tocino","papa","papasfritas"].forEach(k=>{pi(k).h=true});
/* Boton Actualizar */
(function(){const h=document.querySelector("header");if(!h)return;
const b=document.createElement("button");b.id="btnAct";b.innerHTML="🔄<br><small>Actualizar</small>";
b.style.cssText="margin-left:auto;border:0;background:rgba(255,255,255,.22);color:#fff;font:inherit;font-size:20px;line-height:1.1;border-radius:14px;padding:6px 10px;text-align:center";
b.querySelector("small").style.fontSize="11px";
b.onclick=()=>{b.textContent="Actualizando...";
Promise.all([fetch(location.pathname,{cache:"reload"}),fetch("extra.js",{cache:"reload"})]).catch(()=>{}).finally(()=>{location.href=location.pathname+"?v="+Date.now()})};
h.appendChild(b)})();
/* Lista del super: boton para desmarcar si en realidad si hay */
grupos=function(L){
 if(!L.length)return '<div class="vacio">No falta nada por ahora 🎉</div>';
 return TIENDAS.map(([c,n])=>{const g=L.filter(x=>x.s===c);return g.length?`<h3>🏬 ${n} (${g.length})</h3>`+g.map(x=>`<div class="fila" style="flex-wrap:wrap"><div class="n">${x.txt}</div><button class="mini" data-k="${x.k}">Compré</button><button class="mini" data-k="${x.k}" style="background:#fde4df">✕ Sí hay</button></div>`).join(""):""}).join("");
};
/* Despensa: dos botones Hay / No hay, y la pantalla no salta arriba */
(function(){
const ps=pintaSuper;
pintaSuper=function(){
 ps();
 vista.querySelectorAll("button[data-h]").forEach(old=>{
  const k=old.dataset.h,val=!!stock(k),row=old.parentElement;
  row.style.flexWrap="wrap";
  const nm=row.querySelector(".n");if(nm)nm.style.flexBasis="100%";
  const mk=(v,t)=>{const b=document.createElement("button");b.setAttribute("data-set",k);b.textContent=t;
   const on=(val===v);
   b.style.cssText="flex:1;border-radius:12px;padding:10px 0;font:inherit;font-size:15px;"+(on?(v?"background:#e4f4e8;color:#1d6b3a;border:2px solid #1d6b3a;font-weight:700;":"background:#fde4df;color:#c4432b;border:2px solid #c4432b;font-weight:700;"):"background:#fff;color:#8a7a70;border:1px solid #e6dccf;");
   b.onclick=()=>{poner(k,v);pinta()};return b};
  row.replaceChild(mk(true,"✓ Hay"),old);
  row.appendChild(mk(false,"✕ No hay"));
 });
};
const pp=pinta;let antesSuper=false;
pinta=function(){
 const keep=(antesSuper&&tab==="super"&&!abierta&&!cocinado)?vista.scrollTop:0;
 pp();
 antesSuper=(tab==="super"&&!abierta&&!cocinado);
 if(keep)vista.scrollTop=keep;
};
})();
