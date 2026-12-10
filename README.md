<div align="center">

# ÁUREA

**Cosmética de autor · Desde 2014**

E-commerce de cosmética con ingredientes botánicos, hecho con React, Vite y Firebase.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Firestore%20%2B%20Auth-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![React Router](https://img.shields.io/badge/React%20Router-7-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![Sass](https://img.shields.io/badge/Sass-SCSS-CC6699?style=flat-square&logo=sass&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

[**Ver demo →**](https://TU-PROYECTO.vercel.app) <!-- Reemplazá por la URL real de Vercel -->

</div>

---

![Inicio](docs/screenshots/home.png)

## Sobre el proyecto

Áurea es una tienda online con catálogo de productos, carrito persistente, cuentas de usuario y un panel de administración para gestionar productos y cupones. Los datos viven en **Cloud Firestore** y el login usa **Firebase Authentication**.

Proyecto realizado para el **curso de React de Talento Tech**.

## Capturas

| Productos | Detalle |
| :---: | :---: |
| ![Productos](docs/screenshots/productos.png) | ![Detalle de producto](docs/screenshots/detalle.png) |
| **Carrito** | **Nosotros** |
| ![Carrito](docs/screenshots/carrito.png) | ![Nosotros](docs/screenshots/nosotros.png) |
| **Ingresar** | |
| ![Login](docs/screenshots/login.png) | |

## Funcionalidades

### Catálogo
- Listado de productos leído desde Firestore (`ItemListContainer`).
- Productos en oferta destacados en el Inicio.
- Página de detalle por producto (`/productos/:slug`) con selector de cantidad según el stock.

### Carrito
- Estado global con **Context API** (`CarritoContext` + hook `useCarrito`).
- Agregar desde la card o desde el detalle, sumar y restar unidades, eliminar un producto y vaciar el carrito.
- La cantidad nunca supera el stock disponible.
- Se guarda en `localStorage`, así que no se pierde al recargar.

### Autenticación
- `AuthContext` con el usuario logueado, conectado a **Firebase Authentication** (email y contraseña).
- Formularios de login y registro con validaciones y mensajes de error en español.
- Rutas protegidas: `/perfil` requiere sesión y `/admin/*` requiere ser **el** administrador.
- Un único admin, definido por la variable `VITE_ADMIN_EMAIL`. Al resto de los usuarios se les muestra una página de "sin permisos".

### Panel de administración
- **Productos:** listado con Editar y Eliminar, y formulario de alta y edición con validaciones.
- **Cupones:** alta y baja de cupones con porcentaje de descuento y fecha de vencimiento opcional, elegida con un calendario en español (formato dd/mm/aaaa).
- Botón **"Cargar datos iniciales"** para poblar Firestore con el catálogo y el equipo de ejemplo.

### Nosotros
- Equipo cargado desde Firestore, con fotos que pasan de blanco y negro a color al pasar el mouse.

### Experiencia de uso
- Spinners de carga, mensajes de error y estados vacíos en todas las vistas con datos.
- Tiempo máximo de espera de 10 segundos para las llamadas a Firebase.
- Cada navegación interna arranca arriba de todo (`ScrollToTop`).
- Diseño responsive para escritorio, tablet y celular.

## Tecnologías

| Herramienta | Versión | Uso |
| --- | --- | --- |
| [React](https://react.dev) | 19.2 | Interfaz |
| [Vite](https://vite.dev) | 8.2 | Servidor de desarrollo y build |
| [React Router](https://reactrouter.com) | 7.18 | Ruteo |
| [Firebase](https://firebase.google.com) | 13.5 | Firestore y Authentication |
| [Sass](https://sass-lang.com) | 1.104 | Estilos (SCSS) |
| [lucide-react](https://lucide.dev) | 1.47 | Íconos |
| [react-day-picker](https://daypicker.dev) | 10.0 | Calendario de los cupones |
| [date-fns](https://date-fns.org) | 4.4 | Formato y validación de fechas |
| [ESLint](https://eslint.org) | 10.8 | Linter |

## Estructura

```text
src/
├── components/          # Componentes de layout y de UI
│   ├── Footer/  Header/  NavBar/  MainContainer/
│   ├── ItemListContainer/   # Trae productos de Firestore y los lista
│   ├── ProtectedRoute/      # Rutas privadas y página "sin permisos"
│   ├── ScrollToTop/         # Scroll arriba al cambiar de página
│   └── ui/                  # Alert, Spinner, Cart, DatePicker, Forms, ProductCard…
├── context/             # CarritoContext y AuthContext (+ hooks useCarrito / useAuth)
├── firebase/            # Configuración de Firebase y carga de datos iniciales (seed)
├── services/            # Acceso a Firestore: products, coupons, team (+ withTimeout)
├── views/               # Páginas: Home, Products, ProductDetail, Cart, About,
│                        #          Auth (login/registro), Profile, Admin
├── sections/            # Títulos y breadcrumbs de cada ruta
├── App.jsx              # Rutas y providers
└── main.jsx             # Punto de entrada
public/data/products.json   # Catálogo de ejemplo que usa el seed
firestore.rules             # Reglas de seguridad de Firestore
vercel.json                 # Rewrite para que funcionen las rutas en Vercel
```

## Cómo correrlo

### Requisitos
- **Node.js 20.19+ o 22.12+** (lo pide Vite 8)
- Un proyecto de **Firebase** (ver [Configurar Firebase](#configurar-firebase))

### Instalación

```bash
git clone https://github.com/tobias-irigoyen/aurea-cosmetics-pre-entrega.git
cd aurea-cosmetics-pre-entrega
npm install
cp .env.example .env    # en Windows: copy .env.example .env
```

Completá `.env` con los datos de tu proyecto de Firebase y arrancá el servidor:

```bash
npm run dev
```

> Vite lee `.env` solo al arrancar. Si lo cambiás, reiniciá `npm run dev`.

### Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo en `http://localhost:5173` |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Sirve el build de producción localmente |
| `npm run lint` | Revisa el código con ESLint |

## Variables de entorno

Todas van en `.env`, que **no se sube al repo**. Hay una plantilla en `.env.example`.

| Variable | Descripción |
| --- | --- |
| `VITE_FIREBASE_API_KEY` | API key de la app web de Firebase |
| `VITE_FIREBASE_AUTH_DOMAIN` | Dominio de autenticación (`<proyecto>.firebaseapp.com`) |
| `VITE_FIREBASE_PROJECT_ID` | ID del proyecto de Firebase |
| `VITE_FIREBASE_STORAGE_BUCKET` | Bucket de Storage |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Sender ID |
| `VITE_FIREBASE_APP_ID` | ID de la app web |
| `VITE_ADMIN_EMAIL` | Email del único usuario con acceso al panel de administración |

## Configurar Firebase

1. Creá un proyecto en la [consola de Firebase](https://console.firebase.google.com).
2. Agregá una **app web** (ícono `</>`) y copiá los valores de `firebaseConfig` a tu `.env`.
3. **Firestore Database** → *Crear base de datos*.
4. **Firestore → Reglas:** pegá el contenido de [`firestore.rules`](firestore.rules) y publicá. Con esas reglas:
   - `productos` y `equipo` los puede leer cualquiera, pero solo los modifica el admin.
   - `cupones` solo los lee y los modifica el admin.
   - Todo lo demás queda cerrado.

   > El email del admin está escrito en `firestore.rules`. Tiene que coincidir con `VITE_ADMIN_EMAIL`.
5. **Authentication → Sign-in method:** habilitá **Correo electrónico/contraseña**.
6. Creá la cuenta del admin (el email de `VITE_ADMIN_EMAIL`, por ejemplo `admin@aureacosmetics.com`). Podés hacerlo desde `/registro` en el sitio o desde *Authentication → Users*.
7. Ingresá con esa cuenta, andá a **`/admin/productos`** y tocá **"Cargar datos iniciales"**. Se cargan los productos y el equipo de ejemplo.

## Deploy en Vercel

1. En [Vercel](https://vercel.com), *Add New → Project* e importá el repositorio. Vercel detecta Vite solo: build `npm run build`, salida `dist`.
2. En **Settings → Environment Variables**, cargá las mismas variables del `.env`.
3. Hacé el deploy. Si agregás o cambiás variables después, hacé un **Redeploy**, porque no se aplican a un deploy que ya existe.
4. En Firebase, **Authentication → Settings → Authorized domains**, agregá el dominio de Vercel (`tu-proyecto.vercel.app`). Si no, el login falla en producción.

El archivo [`vercel.json`](vercel.json) redirige todas las rutas a `index.html`. Así, entrar directo a una URL como `/productos/aceite-facial-regenerador` o recargar la página no da 404.

## Rutas

| Ruta | Acceso | Página |
| --- | --- | --- |
| `/` | Pública | Inicio con productos en oferta |
| `/productos` | Pública | Catálogo completo |
| `/productos/:slug` | Pública | Detalle de producto |
| `/carrito-de-compras` | Pública | Carrito |
| `/nosotros` | Pública | Quiénes somos y equipo |
| `/contacto` | Pública | Contacto (en construcción) |
| `/login` · `/registro` | Pública | Ingresar y crear cuenta |
| `/perfil` | Con sesión | Mi cuenta |
| `/admin/productos` | Solo admin | Gestión de productos |
| `/admin/productos/nuevo` | Solo admin | Alta de producto |
| `/admin/productos/editar/:id` | Solo admin | Edición de producto |
| `/admin/cupones` | Solo admin | Gestión de cupones |

## Autor

Hecho por **Tobías Irigoyen** para el curso de React de Talento Tech.
