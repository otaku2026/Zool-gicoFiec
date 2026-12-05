// Navegación móvil
const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(menuButton&&nav){
  menuButton.addEventListener('click',()=>{
    const opened=nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded',String(opened));
    menuButton.setAttribute('aria-label',opened?'Cerrar menú':'Abrir menú');
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded','false');
  }));
}

// Filtros y búsqueda del catálogo de especies
const filters=document.querySelectorAll('[data-filter]');
const speciesCards=document.querySelectorAll('.species-grid [data-category]');
const search=document.querySelector('#species-search');
let selected='todos';
function filterSpecies(){
  const term=(search?.value||'').trim().toLocaleLowerCase('es');
  speciesCards.forEach(card=>{
    const category=card.dataset.category;
    const name=card.dataset.search||card.textContent;
    const matchesCategory=selected==='todos'||category===selected;
    const matchesTerm=name.toLocaleLowerCase('es').includes(term);
    card.hidden=!(matchesCategory&&matchesTerm);
  });
}
filters.forEach(button=>button.addEventListener('click',()=>{
  filters.forEach(item=>item.classList.remove('active'));
  button.classList.add('active');
  selected=button.dataset.filter;
  filterSpecies();
}));
search?.addEventListener('input',filterSpecies);

// Abrir/cerrar la ficha dentro de la tarjeta de cada animal
document.querySelectorAll('[data-species-toggle]').forEach(button=>{
  button.addEventListener('click',()=>{
    const detail=document.getElementById(button.getAttribute('aria-controls'));
    if(!detail) return;
    const open=detail.hidden;
    detail.hidden=!open;
    button.setAttribute('aria-expanded',String(open));
    button.textContent=open?'Cerrar información  ↑':'Conoce un poco más  ↘';
    button.closest('.species-card')?.classList.toggle('is-expanded',open);
  });
});

// Menú de descubrimiento: la fotografía se desplaza y deja aparecer las secciones.
const discoverButton=document.querySelector('[data-discover-trigger]');
const discoveryPanel=document.querySelector('#home-discovery-panel');
const discoveryStage=document.querySelector('[data-hero-explorer]');
const homeHero=document.querySelector('[data-home-hero]');
if(discoverButton&&discoveryPanel&&discoveryStage){
  discoverButton.addEventListener('click',()=>{
    const open=discoverButton.getAttribute('aria-expanded')!=='true';
    discoverButton.setAttribute('aria-expanded',String(open));
    discoveryStage.classList.toggle('is-open',open);
    homeHero?.classList.toggle('is-discovery-open',open);
    discoveryPanel.classList.toggle('is-open',open);
    discoveryPanel.setAttribute('aria-hidden',String(!open));
    discoveryPanel.inert=!open;
    discoverButton.innerHTML=open?'Cerrar opciones <span aria-hidden="true">↑</span>':'Descubrir más <span aria-hidden="true">↓</span>';
  });
}

// Pestañas interactivas de Nosotros.
const aboutTabs=document.querySelectorAll('[data-about-tab]');
const aboutPanels=document.querySelectorAll('[data-about-panel]');
aboutTabs.forEach(tab=>tab.addEventListener('click',()=>{
  const key=tab.dataset.aboutTab;
  aboutTabs.forEach(item=>{
    const active=item===tab;
    item.classList.toggle('active',active);
    item.setAttribute('aria-selected',String(active));
    item.setAttribute('tabindex',active?'0':'-1');
  });
  aboutPanels.forEach(panel=>{
    const active=panel.dataset.aboutPanel===key;
    panel.classList.toggle('is-hidden',!active);
    panel.hidden=!active;
  });
}));

// Formulario: valida y prepara un resumen local para imprimir
const form=document.querySelector('#contact-form');
if(form){
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!form.reportValidity()) return;
    const data=Object.fromEntries(new FormData(form).entries());
    delete data.acepta;
    data.fecha=new Intl.DateTimeFormat('es-PA',{dateStyle:'long',timeStyle:'short'}).format(new Date());
    try{
      sessionStorage.setItem('zf_contact_submission',JSON.stringify(data));
      window.location.href='confirmacion.html';
    }catch(error){
      const status=document.querySelector('#form-message');
      if(status) status.textContent='No fue posible preparar el resumen en este navegador. Intenta nuevamente.';
    }
  });
}

// Cursor personalizado con el sello ZF en equipos con mouse o trackpad
const canUseCustomCursor=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if(canUseCustomCursor){
  const cursor=document.createElement('div');
  cursor.className='custom-cursor';
  cursor.setAttribute('aria-hidden','true');
  cursor.textContent='ZF';
  document.body.appendChild(cursor);
  document.body.classList.add('has-custom-cursor');
  window.addEventListener('pointermove',event=>{
    cursor.style.left=event.clientX+'px';
    cursor.style.top=event.clientY+'px';
  },{passive:true});
  document.addEventListener('pointerover',event=>{
    cursor.classList.toggle('is-over-link',!!event.target.closest('a,button,summary,input,select,textarea'));
  });
  document.addEventListener('pointerdown',()=>cursor.classList.add('is-pressed'));
  document.addEventListener('pointerup',()=>cursor.classList.remove('is-pressed'));
}


// Calculadora sencilla de tarifas de admisión (demostración académica).
const ticketType=document.querySelector('#ticket-type');
const ticketQuantity=document.querySelector('#ticket-quantity');
const visitTotal=document.querySelector('#visit-total');
function updateVisitTotal(){
  if(!ticketType||!ticketQuantity||!visitTotal) return;
  const unitPrice=Number(ticketType.value);
  const quantity=Math.max(1,Math.min(20,Number.parseInt(ticketQuantity.value,10)||1));
  ticketQuantity.value=String(quantity);
  visitTotal.textContent=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(unitPrice*quantity);
}
ticketType?.addEventListener('change',updateVisitTotal);
ticketQuantity?.addEventListener('input',updateVisitTotal);
updateVisitTotal();

// Página de confirmación: muestra los datos de la sesión de contacto.
const receiptBox = document.querySelector('#receipt-content');

if (receiptBox) {
  let submission = null;

  try {
    submission = JSON.parse(
      sessionStorage.getItem('zf_contact_submission') || 'null'
    );
  } catch (error) {
    submission = null;
  }

  if (!submission) {
    receiptBox.innerHTML = `
      <div class="empty-receipt">
        <h3>No hay un envío reciente.</h3>
        <p>Completa el formulario para generar tu resumen.</p>
        <a class="link" href="contacto.html">Ir al formulario ↗</a>
      </div>
    `;
  } else {
    const receiptLabels = {
      nombre: 'Nombre completo',
      correo: 'Correo electrónico',
      telefono: 'Teléfono',
      motivo: 'Motivo de contacto',
      mensaje: 'Mensaje',
      fecha: 'Fecha de registro'
    };

    const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[character]);

    receiptBox.innerHTML = Object.keys(receiptLabels)
      .filter((key) => submission[key])
      .map((key) => `
        <div class="receipt-row">
          <span>${receiptLabels[key]}</span>
          <strong>${escapeHTML(submission[key]).replace(/\n/g, '<br>')}</strong>
        </div>
      `)
      .join('');
  }
}

// Imprime el resumen cuando el usuario pulsa el botón correspondiente.
document.querySelector('[data-print-button]')?.addEventListener('click', () => {
  window.print();
});

