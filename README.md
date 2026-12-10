# Oniric

![Oniric — Tienda de moda](src/assets/Oniric-logo.png)

**Oniric** es una plataforma de comercio electrónico desarrollada con React y Vite para una tienda de moda contemporánea. El proyecto integra navegación entre catálogos, gestión de productos, autenticación de usuarios y administración protegida con Firebase, ofreciendo una experiencia coherente, adaptable y preparada para producción.

**Aplicación desplegada:** [oniric-ropa-whismical.netlify.app](https://oniric-ropa-whismical.netlify.app)

## Presentación del producto

Oniric combina una identidad visual propia con funcionalidades completas de e-commerce:

- Catálogo de prendas organizado por categorías.
- Vista detallada de productos.
- Carrito de compras con gestión global del estado.
- Búsqueda de productos en tiempo real.
- Panel privado para administrar el catálogo.
- Autenticación segura con Firebase.
- Publicación en Netlify con soporte para navegación mediante rutas.

## Funcionalidades implementadas

### Carrito y experiencia de compra

- Gestión centralizada del carrito mediante `CartContext` y Context API.
- Incorporación y eliminación de productos.
- Vaciado completo del carrito y cálculo del total.
- Contador de unidades y confirmación del proceso de compra.
- Interfaz organizada mediante componentes específicos para productos, listado y resumen.

### Autenticación y accesos protegidos

- Gestión del estado de usuario mediante `AuthContext`.
- Inicio de sesión conectado a Firebase Authentication.
- Observación de la sesión activa y cierre de sesión.
- Protección de las rutas administrativas mediante `ProtectedRoute`.
- Acceso al panel exclusivo de administración únicamente para usuarios autenticados.
- Metadatos del área administrativa configurados para evitar su indexación.

### Administración de productos con Firebase

- CRUD completo sobre la colección `products` de Cloud Firestore.
- Alta de productos desde formularios controlados.
- Validaciones de datos antes del envío.
- Carga de imágenes mediante servicio dedicado.
- Selección y edición de productos existentes.
- Eliminación de productos con una confirmación previa dentro de la interfaz.
- Estados diferenciados para carga, éxito y error.
- Mensajes de feedback luego de completar las operaciones.

### Catálogo y navegación

- Búsqueda interactiva por nombre con filtrado en tiempo real.
- Navegación por rutas públicas y privadas con React Router.
- Filtros y categorías de productos.
- Vistas separadas para listado, detalle y carrito.
- Estados de carga y errores visibles durante la consulta de datos.

### Diseño, accesibilidad y SEO

- Interfaz adaptable para dispositivos móviles, tablet y escritorio.
- Maquetación con React-Bootstrap y estilos responsivos mediante CSS.
- Componentes visuales modulares y hojas de estilo organizadas por funcionalidad.
- Iconografía y recursos gráficos integrados en la interfaz.
- Gestión dinámica de títulos y metadescripciones con React Helmet.
- Configuración básica de SEO y metadatos específicos para la administración.

## Tecnologías

- React 19
- Vite 8
- React Router DOM
- React-Bootstrap y Bootstrap
- Context API
- Firebase Authentication
- Cloud Firestore
- React Helmet Async
- React Icons
- JavaScript ES6+
- CSS y HTML
- Netlify

## Arquitectura y estructura

```text
React-Cerpa/
├── public/
├── src/
│   ├── Components/
│   │   ├── AdminComponents/
│   │   ├── Cart/
│   │   ├── Header/
│   │   ├── Item/
│   │   ├── ItemDetail/
│   │   ├── ItemList/
│   │   ├── Login/
│   │   ├── ProtectedRoute/
│   │   └── SearchBar/
│   ├── assets/
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   ├── firebase/
│   │   └── config.js
│   ├── layouts/
│   ├── services/
│   │   ├── productService.js
│   │   └── uploadImage.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── netlify.toml
├── package.json
└── vite.config.js
```

## Requisitos

- Node.js 18 o superior
- npm
- Proyecto configurado en Firebase Authentication y Cloud Firestore

## Instalación local

```bash
npm install
```

## Ejecución

```bash
npm run dev
```

Vite mostrará la URL local desde la consola.

## Scripts disponibles

- `npm run dev` — inicia el servidor de desarrollo.
- `npm run build` — genera la versión optimizada para producción.
- `npm run preview` — sirve localmente la build generada.
- `npm run lint` — ejecuta ESLint sobre el proyecto.

## Configuración de Firebase

La aplicación utiliza Firebase para autenticación y persistencia del catálogo. Las credenciales y reglas de acceso deben configurarse en `src/firebase/config.js` y en el proyecto correspondiente de Firebase.

Para un despliegue seguro se recomienda:

- Restringir las operaciones administrativas a usuarios autorizados.
- Mantener reglas adecuadas en Authentication y Firestore.
- Definir las variables y credenciales necesarias en el entorno de publicación.

## Despliegue

El proyecto cuenta con configuración de Netlify mediante `netlify.toml`, incluyendo una regla de redirección para mantener el funcionamiento de las rutas administradas por React Router.

```bash
npm run build
```

El contenido generado se publica desde el directorio de salida configurado por Vite.

## Estado del proyecto

Oniric se encuentra como una versión completa de tienda online y administración, con catálogo dinámico, sesión de usuario, carrito, búsqueda, CRUD de productos, diseño adaptable y despliegue configurado.

## Autor

Desarrollado por **Maria Cerpa**.
