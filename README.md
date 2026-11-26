# Clínica NutriVida — Frontend React

Migración a **React + Vite** del sitio HTML/CSS/JS de NutriVida, conectado al backend Spring Boot **nutrivida** (guía 3.2.2: conexión Backend Spring Boot + Frontend React con CRUD).

## Cómo ejecutar
1. Inicia el backend **nutrivida** (Spring Boot, puerto 8080).
2. En esta carpeta:
```bash
npm install
npm run dev
```
3. Abre http://localhost:5173

## Usuarios de prueba
| Rol | Correo | Clave |
| --- | --- | --- |
| Nutricionista | m.fernandez@nutrivida.cl | 123456 |
| Paciente | v.morales@gmail.com | 123456 |

## Autenticación JWT
- El login (`/login`) y el registro (`/registro`) se validan en el backend (`POST /api/auth/login` y `/api/auth/registro`).
- El backend devuelve un **token JWT** que se guarda en `localStorage` (clave `usuarioSesion`).
- `src/services/api.js` agrega automáticamente `Authorization: Bearer <token>` a cada petición.
- Si el backend responde 401 (token vencido), se cierra la sesión y se vuelve al login.

## Conexión con el backend (axios)
`src/services/PlanService.js` llama a `http://localhost:8080/api/planes` (crear, editar y eliminar requieren token de nutricionista):

| Acción | Método | Pantalla |
| --- | --- | --- |
| Listar planes | GET /api/planes | Inicio, Catálogo, Detalle, Gestión de Planes |
| Obtener un plan | GET /api/planes/{id} | Editar plan |
| Crear plan | POST /api/planes | Gestión de Planes → Agregar Nuevo Plan |
| Editar plan | PUT /api/planes/{id} | Gestión de Planes → Editar |
| Eliminar plan | DELETE /api/planes/{id} | Gestión de Planes → Eliminar |

## Rutas
| Ruta | Página original | Acceso |
| --- | --- | --- |
| `/` | index.html | Público |
| `/productos` | productos.html | Público |
| `/producto?id=N` | producto.html | Público |
| `/login` | login.html | Público |
| `/registro` | registro.html | Público |
| `/paciente` | vista_paciente.html | Paciente |
| `/nutricionista` | vista_nutricionista.html | Nutricionista |
| `/planes` | (nuevo) lista de planes — CRUD | Nutricionista |
| `/planes/add` | (nuevo) formulario crear plan | Nutricionista |
| `/planes/edit/:id` | (nuevo) formulario editar plan | Nutricionista |

## Estructura
```
src/
├── services/api.js           cliente axios: URL del backend y envío del token JWT
├── services/AuthService.js   login y registro contra el backend
├── services/PlanService.js   llamadas HTTP del CRUD de planes
├── services/sesion.js        sesión en localStorage y formato de precios
├── components/               Header, Footer, BotonArriba, RutaProtegida, TarjetaPlan, PlanList, PlanForm
├── pages/                    Inicio, Productos, Producto, Login, Registro, VistaPaciente, VistaNutricionista
├── data/                     nutricionistas y citas (los mismos del sitio original)
├── estilos.css               CSS original + estilos que estaban dentro de login y vista_nutricionista
├── App.jsx                   rutas con react-router-dom
└── main.jsx
public/img, public/video      imágenes y video originales
```

## Guías 3.2.1 y 3.2.2: qué se implementó
| Requisito | Dónde |
| --- | --- |
| Entidad JPA, repositorio, servicio y controlador REST | Backend `nutrivida` (`Plan`, `PlanRepository`, `PlanService`, `PlanController`) |
| Base de datos H2 en `application.properties` | Backend `nutrivida` |
| Servicio con axios | `src/services/PlanService.js` |
| Componentes listar / crear / editar / eliminar | `src/components/PlanList.jsx` y `PlanForm.jsx` |
| Estado con `useState` y `useEffect` | `PlanList`, `PlanForm`, páginas |
| Enrutamiento con react-router-dom | `src/App.jsx` |
| CORS | Backend `nutrivida` → `config/CorsConfig.java` |

### Desafíos adicionales (guía 3.2.2)
| Desafío | Implementación |
| --- | --- |
| 1. Paginación | Gestión de Planes muestra 3 planes por página (Anterior / Siguiente) |
| 2. Búsqueda | Buscador por nombre o categoría en Gestión de Planes |
| 3. Autenticación | Login con JWT contra el backend, roles (paciente / nutricionista) y rutas protegidas (`RutaProtegida`) |
| 4. Diseño con CSS | CSS original del sitio NutriVida (`estilos.css`) |
| 5. Validación de formularios | Nombre ≥ 3 caracteres, descripción ≥ 10, precio entre $1.000 y $500.000 |
| 6. Manejo de errores y feedback | Mensaje si el backend no responde y confirmación al crear, editar o eliminar |
