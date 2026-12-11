# 🚀 Landing Template - Villarrica

Plantilla reutilizable de Landing Page para negocios locales de Villarrica y Guairá.
Creada para vender páginas web rápidas, baratas y que generen pedidos por WhatsApp. Sin dominio, sin hosting caro, sin complicaciones.

> **Precio de venta sugerido:** Gs. 300.000 pago único  
> **Tiempo de entrega:** 24 - 48 hs  
> **Deploy:** Vercel / Netlify (gratis)

---

## ✨ ¿Qué hace esta plantilla?

- ✅ Se ve perfecto en celular (Mobile First)
- ✅ Botón flotante de WhatsApp siempre visible
- ✅ Cada producto tiene su propio botón "Pedir este" que abre WhatsApp con el pedido ya escrito
- ✅ Botón "Cómo llegar" que abre Google Maps
- ✅ Muestra reseñas, horarios, dirección e Instagram
- ✅ Carga rápida, sin WordPress, sin base de datos

**Ideal para:** Lomiterías, Florerías, Boutiques, Gimnasios, Institutos, Peluquerías, Farmacias, Cafeterías.

---

## 📁 Estructura del Proyecto

```bash
landing-template/
├── index.html          # Estructura - NO editar por cliente
├── css/
│   └── style.css       # Diseño - Colores, fuentes, botones
├── js/
│   ├── config.js       # ⭐ ÚNICO ARCHIVO A EDITAR POR CLIENTE
│   └── main.js         # Lógica - Renderiza productos y botones
├── assets/
│   ├── img/            # Fotos del cliente
│   │   ├── logo.png
│   │   ├── portada.jpg
│   │   ├── producto-1.jpg
│   │   ├── producto-2.jpg
│   │   └── producto-3.jpg
│   └── icons/
├── README.md
└── .gitignore
```

### Regla de Oro

| Archivo | ¿Se toca por cliente? |
| :--- | :--- |
| `index.html` | ❌ NO |
| `css/style.css` | ❌ NO (solo si cambia color de marca) |
| `js/main.js` | ❌ NO |
| `js/config.js` | ✅ SÍ - Solo acá |
| `assets/img/` | ✅ SÍ - Cambiar fotos |

---

## 🛠️ Cómo usar para un cliente nuevo

### 1. Clonar / Copiar la plantilla

```bash
# Opción A: Copiar carpeta
cp -r landing-template/ cliente-floreria-maria

# Opción B: Clonar repo
git clone https://github.com/TU-USUARIO/landing-template.git cliente-floreria-maria
```

### 2. Editar SOLO `js/config.js`

```javascript
const CLIENTE = {
  nombre: "Florería María",
  descripcion: "Ramos y arreglos frescos en Villarrica.",
  badge: "⭐ 4.9 • 85 reseñas en Google",
  info: "📍 Av. Gral. Díaz 123, Villarrica<br>🕒 Lun a Sáb • 08:00 a 19:00 hs",
  whatsapp: "595984123456", // Sin +, sin espacios
  mapsUrl: "https://maps.app.goo.gl/TU-LINK",
  instagram: "@floreria.maria",
  imagenPortada: "assets/img/portada.jpg",
  comoPedir: "1. Elegí tu arreglo<br>2. Apretá 'Pedir este'<br>3. Te abre WhatsApp",
  productos: [
    { 
      nombre: "Ramo de Rosas", 
      precio: "Gs. 120.000", 
      desc: "12 rosas rojas + tarjeta.", 
      foto: "assets/img/producto-1.jpg" 
    }
  ]
};
```

### 3. Cambiar las fotos

Reemplazá los archivos en `assets/img/` manteniendo el mismo nombre:

- `portada.jpg` - Foto principal (1200x800)
- `producto-1.jpg` - Foto producto 1 (600x600)
- `producto-2.jpg` - Foto producto 2
- `producto-3.jpg` - Foto producto 3

> **Tip:** Pedile al cliente que te pase las fotos por WhatsApp en buena calidad. No uses fotos de Google.

### 4. Probar en local

```bash
# Con VS Code: Click derecho en index.html > Open with Live Server

# O con Python:
python -m http.server 5500
# Abrir: http://localhost:5500
```

### 5. Subir a Vercel (Gratis)

1. Entrar a [vercel.com](https://vercel.com) > **Add New** > **Project**
2. Importar el repo `cliente-floreria-maria`
3. Hacer clic en **Deploy** -> Te da el link: `https://vercel.app`
4. Pasar el link al cliente y cobrar el 50% restante.

---

## 🎨 Cómo cambiar colores por rubro

En `css/style.css` cambiá las variables:

```css
:root {
  --primary: #25D366; /* Botón WhatsApp - no cambiar */
  --bg: #FFF8F0;      /* Fondo */
  --accent: #FFC107;  /* Color de marca */
}
```

**Sugeridos:**
- **Lomitería / Hamburguesería:** `--bg: #FFF8F0` / `--accent: #FFC107` (Amarillo)
- **Florería / Boutique:** `--bg: #FFF0F5` / `--accent: #EC4899` (Rosado)
- **Gimnasio / Instituto:** `--bg: #111111` / `--accent: #FACC15` (Negro + Amarillo)
- **Farmacia:** `--bg: #EFF6FF` / `--accent: #2563EB` (Azul)

---

## 💰 Modelo de Negocio

**Plan Básico - Gs. 300.000 (pago único)**
- **Incluye:** Esta plantilla + 3 a 6 productos + WhatsApp + Maps
- **No incluye:** Dominio propio, cambios mensuales, sistema de pedidos automatizado

**Upsells:**
- Dominio propio `.com.py` + conexión: `+ Gs. 250.000 / año`
- Cambio de productos / precios: `Gs. 50.000 por cambio`
- Plan Mensual (mantenimiento + cambios ilimitados): `Gs. 150.000 / mes`
- Sistema de Pedidos Automatizado por WhatsApp: `+ Gs. 800.000`

**Forma de cobro:** 50% de seña antes de empezar, 50% al entregar el link.

---

## 📦 Versiones

- **v1.0.0** - Plantilla base HTML/CSS/JS separados + `config.js`
- **Próximo: v1.1.0** - Soporte para categorías (Ej: Lomitos / Bebidas / Postres)

---

## 👩‍💻 Autora

**[Tu Nombre]** - Lic. en Ciencias Informáticas  
Villarrica, Guairá - Paraguay  

Hago páginas web para negocios de Guairá que quieren vender más por WhatsApp sin pagar mensualidades caras.

---

## 📄 Licencia

Uso privado para proyectos comerciales de la autora. No redistribuir sin permiso.



### Qué tenés que cambiar antes de hacer el commit

1. Donde dice `TU-USUARIO` poné tu usuario real de GitHub
2. Donde dice `[Tu Nombre]` poné tu nombre
3. Si querés, agregá tu número de WhatsApp al final

Y ahora sí, hacé el primer commit con todo junto:

```bash
git add .
git commit -m "feat: v1.0.0 landing template + README - estructura html/css/js separados"
git push origin main

