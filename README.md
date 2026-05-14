# 🦗 BioInsect — Nutrientes del Futuro

Landing page fiel al mockup original. HTML + CSS + JS vanilla. Compatible con GitHub Pages.

## Estructura de archivos

```
bioinsect/
├── index.html                  → Todas las secciones (Inicio, Productos, Consumidores, Contacto)
├── style.css                   → Estilos responsive fieles al mockup
├── script.js                   → Menú, animaciones, formulario
├── README.md                   → Este archivo
└── img/
    ├── Logo_bioinsect.jpg      → Logo circular BioInsect
    ├── Galletas_bioinsect.jpg  → Duquesas – galletas de avena y chapulín
    ├── Harina_bioinsect.jpg    → Harina todo uso de chapulín
    └── Proteina_bioinsect.jpg  → Proteína premium vainilla
```

## Secciones

| Sección | Descripción |
|---------|-------------|
| **Inicio** | Texto + logo circular, caja de slogan, 3 productos en círculos |
| **Productos** | Lista con imagen circular + nombre italic + descripción |
| **Primeros consumidores** | Formulario de registro con validación + aviso de privacidad |
| **Contactanos** | Canales de contacto + logo grande + dirección |

## Publicar en GitHub Pages

### Paso 1 — Subir archivos
1. Crea un repositorio público en [github.com](https://github.com).
2. Sube **toda la carpeta** (incluida la subcarpeta `img/` con las 4 imágenes).
   - Opción fácil: arrastra los archivos en la interfaz web de GitHub.
   - Opción terminal:
     ```bash
     git init
     git add .
     git commit -m "feat: BioInsect landing page"
     git branch -M main
     git remote add origin https://github.com/TU_USUARIO/bioinsect.git
     git push -u origin main
     ```

### Paso 2 — Activar GitHub Pages
1. Ve a **Settings → Pages**.
2. Source: rama `main`, carpeta `/ (root)`.
3. Guarda. En ~2 minutos tendrás la URL:
   `https://TU_USUARIO.github.io/bioinsect/`

> **Importante:** las imágenes deben estar en la subcarpeta `img/` exactamente con estos nombres:
> `Logo_bioinsect.jpg`, `Galletas_bioinsect.jpg`, `Harina_bioinsect.jpg`, `Proteina_bioinsect.jpg`

## Contacto BioInsect

| Canal | Dato |
|-------|------|
| Email | EquipoBioinsect01@gmail.com.mx |
| WhatsApp | (+52) 33 8006 2753 |
| Instagram | @BioInsect_Mx |
| Facebook | BioInsect México Oficial |
| Dirección | Av. Innovación Sustentable #245, Col. Parque Tecnológico, Guadalajara, Jalisco, C.P. 44100 |

---
© 2026 BioInsect. Proyecto académico. Los datos nutricionales son referenciales.
