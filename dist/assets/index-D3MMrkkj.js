(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function r(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(a){if(a.ep)return;a.ep=!0;const o=r(a);fetch(a.href,o)}})();const d={number:"573016419429",display:"+57 301 641 9429",defaultText:"Hola, quisiera información sobre las setas frescas de Distribuidora Setas."};function c(e){return`https://wa.me/${d.number}?text=${encodeURIComponent(e)}`}const p=[{id:"champinon",name:"Champiñón",scientific:"Agaricus bisporus",desc:"El clásico de todas las cocinas. Sabor suave y textura firme, perfecto para guisos, salteados, pizzas y cremas.",art:"mush-champignon",presentations:["250 g","500 g","1 kg"]},{id:"orellana",name:"Orellana",scientific:"Pleurotus ostreatus",desc:"Sabor delicado y cuerpo carnoso. Ideal para salteados, woks, sopas y recetas gourmet.",art:"mush-orellana",presentations:["250 g","500 g","1 kg"]},{id:"crimini",name:"Crimini",scientific:"Agaricus bisporus (baby bella)",desc:"Prima de la portobello: aroma más intenso y sabor profundo. Perfecta para asados, rellenos y salsas.",art:"mush-crimini",presentations:["250 g","500 g","1 kg"]}],m={cotizarPerProducto:(e,t)=>`Hola, quiero cotizar ${e} en presentación de ${t} (empacado al vacío).`,mayor:"¿Necesitas volúmenes para restaurante, fruver o tienda? Escríbenos por WhatsApp y te damos precios al mayor y rutas de entrega.",pedido:"Hola, quiero hacer un pedido de setas frescas de Distribuidora Setas.",zona:"Hola, quiero consultar la zona de entrega y las rutas de su distribuidora."},E=[{icon:"icon-timer",title:"Más vida útil",desc:"El empacado al vacío conserva la frescura y el sabor por mucho más tiempo."},{icon:"icon-leaf",title:"Frescura garantizada",desc:"Empacamos el mismo día de cosecha: lo que recibes es lo recién cortado."},{icon:"icon-snowflake",title:"Cadena en frío",desc:"Transporte y almacenamiento refrigerados de principio a fin."},{icon:"icon-layers",title:"Porciones exactas",desc:"Presentaciones de 250 g, 500 g y 1 kg para pedir justo lo que necesitas."},{icon:"icon-chefhat",title:"Para profesionales",desc:"Volúmenes y rutas pensadas para restaurantes, fruver y mercados."},{icon:"icon-chat",title:"Pedido en minutos",desc:"Un solo mensaje de WhatsApp y coordinamos entrega o recogida."}],A=[{title:"Elige tu seta",desc:"Selecciona el producto y la presentación que necesitas (250 g, 500 g o 1 kg)."},{title:"Escríbenos",desc:"Envíanos tu pedido por WhatsApp y te confirmamos disponibilidad y precios."},{title:"Recibe o recoge",desc:"Coordinamos entrega en tu zona o recogida programada."}],S=[{icon:"icon-chef",title:"Restaurantes y chefs",desc:"Calidad constante para tus platillos y menús."},{icon:"icon-store",title:"Fruver y tiendas",desc:"Exhibe setas frescas con buena vida útil."},{icon:"icon-users",title:"Mercados y distribuidores",desc:"Volúmenes al mayor con entrega programada."},{icon:"icon-home",title:"Cocinas en casa",desc:"Porciones de 250 g y 500 g ideales para tu cocina."}],q=[{quote:"La calidad ha sido constante desde el primer pedido. Nos llega fresca y perfectamente empacada.",nombre:"Chef",rol:"Restaurante local"},{quote:"Empacan en las presentaciones exactas que necesito para la vitrina. Muy práctica la recorrida por WhatsApp.",nombre:"Encargada",rol:"Tienda fruver"},{quote:"El champiñón duró fresco toda la semana en la nevera. Pedir por WhatsApp fue rapidísimo.",nombre:"Cliente",rol:"Cocina en casa"}],P="Testimonios de ejemplo: edítalos en src/data.ts con reseñas reales de tus clientes.",s=e=>{const t=document.querySelector(e);if(!t)throw new Error(`No se encontró el elemento: ${e}`);return t};s("#cta-hero").href=c(d.defaultText);s("#cta-header").href=c(d.defaultText);s("#cta-nav-mobile").href=c(d.defaultText);s("#cta-steps").href=c(m.pedido);s("#cta-zona").href=c(m.zona);s("#footer-contact").href=c(d.defaultText);s("#contact-phone").textContent=d.display;s("#year").textContent=String(new Date().getFullYear());s("#mayor-note").textContent=m.mayor;const l=p.map(e=>({sel:e.presentations[1]??e.presentations[0]}));function v(e){const t=p[e];return m.cotizarPerProducto(t.name,l[e].sel)}function x(){const e=s("#product-grid");e.innerHTML=p.map((t,r)=>{const n=t.presentations.map(a=>`<button type="button" class="chip" data-product="${t.id}" data-sel="${a}" aria-pressed="${l[r].sel===a}">${a}</button>`).join("");return`
      <article class="product-card reveal" style="--d:${r%3*.06}s">
        <div class="product-art">
          <svg class="mush" role="img" aria-label="${t.name}">
            <use href="#${t.art}"></use>
          </svg>
        </div>
        <div>
          <h3 class="product-name">${t.name}</h3>
          <p class="product-sci">${t.scientific}</p>
        </div>
        <p class="product-desc">${t.desc}</p>
        <div class="chips" role="group" aria-label="Presentaciones de ${t.name}">${n}</div>
        <a class="btn btn-wa" href="${c(v(r))}" target="_blank" rel="noopener">
          <svg class="ic" aria-hidden="true"><use href="#icon-phone"></use></svg>
          Cotizar ${t.name}
        </a>
      </article>`}).join(""),e.addEventListener("click",t=>{const r=t.target.closest(".chip");if(!r)return;const n=p.findIndex(i=>i.id===r.dataset.product);if(n<0)return;l[n].sel=r.dataset.sel??l[n].sel;const a=r.closest(".product-card");if(!a)return;a.querySelectorAll(".chip").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.sel===l[n].sel)));const o=a.querySelector(".btn-wa");o&&(o.href=c(v(n)))})}function T(){s("#benefit-grid").innerHTML=E.map((e,t)=>`
      <article class="benefit-card reveal" style="--d:${t%3*.06}s">
        <span class="benefit-icon">
          <svg class="ic" aria-hidden="true"><use href="#${e.icon}"></use></svg>
        </span>
        <h3>${e.title}</h3>
        <p>${e.desc}</p>
      </article>`).join("")}function k(){s("#steps").innerHTML=A.map((e,t)=>`
      <li class="step reveal" style="--d:${t*.07}s">
        <span class="step-num" aria-hidden="true">${t+1}</span>
        <h3>${e.title}</h3>
        <p>${e.desc}</p>
      </li>`).join("")}function L(){s("#audience-grid").innerHTML=S.map((e,t)=>`
      <article class="audience-card reveal" style="--d:${t%4*.05}s">
        <span class="audience-icon">
          <svg class="ic" aria-hidden="true"><use href="#${e.icon}"></use></svg>
        </span>
        <div>
          <h3>${e.title}</h3>
          <p>${e.desc}</p>
        </div>
      </article>`).join("")}function C(){s("#quote-grid").innerHTML=q.map((e,t)=>`
      <figure class="quote-card reveal" style="--d:${t%3*.06}s">
        <blockquote class="quote-text">“${e.quote}”</blockquote>
        <figcaption class="quote-person">
          <span class="quote-avatar" aria-hidden="true">${e.nombre.charAt(0)}</span>
          <div>
            <strong>${e.nombre}</strong>
            <span>${e.rol}</span>
          </div>
        </figcaption>
      </figure>`).join(""),s("#quote-note").textContent=P}x();T();k();L();C();const f=s("#theme-toggle"),g=document.documentElement;function h(e){g.setAttribute("data-theme",e),f.setAttribute("aria-pressed",String(e==="dark")),f.setAttribute("aria-label",e==="dark"?"Cambiar a modo claro":"Cambiar a modo oscuro")}h(g.getAttribute("data-theme")==="dark"?"dark":"light");f.addEventListener("click",()=>{const e=g.getAttribute("data-theme")==="dark"?"light":"dark";try{localStorage.setItem("setas-theme",e)}catch{}h(e)});const w=window.matchMedia("(prefers-color-scheme: dark)");w.addEventListener("change",e=>{let t=null;try{t=localStorage.getItem("setas-theme")}catch{}t||h(e.matches?"dark":"light")});const u=s("#nav-toggle"),b=s("#site-nav");function y(e){u.setAttribute("aria-expanded",String(e)),u.setAttribute("aria-label",e?"Cerrar menú":"Abrir menú"),b.classList.toggle("is-open",e),document.body.style.overflow=e?"hidden":""}u.addEventListener("click",()=>{y(u.getAttribute("aria-expanded")!=="true")});document.addEventListener("keydown",e=>{e.key==="Escape"&&y(!1)});b.addEventListener("click",e=>{e.target.closest("a")&&y(!1)});document.addEventListener("keydown",e=>{if(u.getAttribute("aria-expanded")!=="true"||e.key!=="Tab")return;const t=b.querySelectorAll("a, button");if(t.length===0)return;const r=t[0],n=t[t.length-1];e.shiftKey&&document.activeElement===r?(e.preventDefault(),n.focus()):!e.shiftKey&&document.activeElement===n&&(e.preventDefault(),r.focus())});const $=document.querySelectorAll(".reveal"),O=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(O||!("IntersectionObserver"in window))$.forEach(e=>e.classList.add("is-visible"));else{const e=new IntersectionObserver(t=>{for(const r of t)r.isIntersecting&&(r.target.classList.add("is-visible"),e.unobserve(r.target))},{threshold:.12,rootMargin:"0px 0px -40px 0px"});$.forEach(t=>e.observe(t))}
