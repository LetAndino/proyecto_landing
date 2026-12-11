// Renderiza todo desde CLIENTE
document.getElementById('page-title').textContent = CLIENTE.nombre + " | Villarrica";
document.getElementById('business-name').textContent = CLIENTE.nombre;
document.getElementById('business-desc').textContent = CLIENTE.descripcion;
document.getElementById('badge').innerHTML = CLIENTE.badge;
document.getElementById('business-info').innerHTML = CLIENTE.info;
document.getElementById('hero-img').src = CLIENTE.imagenPortada;
document.getElementById('how-to-order').innerHTML = CLIENTE.comoPedir;

const waMsg = `Hola ${CLIENTE.nombre}! Quiero hacer un pedido`;
const waLink = `https://wa.me/${CLIENTE.whatsapp}?text=${encodeURIComponent(waMsg)}`;

document.getElementById('btn-wa-hero').href = waLink;
document.getElementById('btn-wa-float').href = waLink;
document.getElementById('btn-maps-hero').href = CLIENTE.mapsUrl;

// Productos
const list = document.getElementById('products-list');
CLIENTE.productos.forEach(p => {
  const msg = `Hola! Quiero 1 ${p.nombre} (${p.precio})`;
  const link = `https://wa.me/${CLIENTE.whatsapp}?text=${encodeURIComponent(msg)}`;
  list.innerHTML += `
    <div class="product-card">
      <img src="${p.foto}" alt="${p.nombre}">
      <div class="info">
        <div style="display:flex;justify-content:space-between"><strong>${p.nombre}</strong><strong>${p.precio}</strong></div>
        <p style="font-size:13px;color:#666">${p.desc}</p>
        <a class="btn-pedir" href="${link}" target="_blank">Pedir este <span class="material-symbols-rounded inline-icon">arrow_forward</span></a>
      </div>
    </div>
  `;
});