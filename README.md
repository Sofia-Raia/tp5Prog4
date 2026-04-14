# 🚀 Trabajo Práctico N° 5 - Programación 4
**Gestión de Estado Centralizado con `useReducer` + Context API y Backend RESTful**

Este proyecto es una aplicación Full-Stack para el registro y gestión de participantes de un evento. El objetivo principal de este Trabajo Práctico fue refactorizar la lógica del estado de la aplicación (pasando de múltiples `useState` a un único `useReducer` centralizado) e implementar la funcionalidad de **Edición** (Update) conectando el frontend con una base de datos relacional a través de una API.

## 🛠️ Tecnologías Utilizadas

**Frontend:**
* React 18
* TypeScript
* Vite (Bundler)
* Context API & `useReducer` (Gestión de Estado)
* Tailwind CSS (Estilos)
* Gestor de paquetes: `pnpm`

**Backend:**
* Python
* FastAPI
* Uvicorn (Servidor ASGI)
* PyMySQL (Conexión a Base de Datos)
* Base de Datos: MySQL

## ✨ Funcionalidades Principales

1. **Lectura (GET):** Carga inicial de todos los participantes desde la base de datos MySQL.
2. **Creación (POST):** Formulario con validaciones básicas para registrar un nuevo participante.
3. **Eliminación (DELETE):** Borrado de participantes actualizando el estado local y la base de datos.
4. **Edición (PUT) - *[NUEVO TP5]*:** * Al seleccionar "Editar" en una tarjeta, los datos se cargan dinámicamente en el formulario.
   * El botón de acción cambia su estado visual y funcional para realizar un `UPDATE` en el backend.
5. **Estado Centralizado:** Toda la lógica de mutación de datos (`AGREGAR`, `ELIMINAR`, `EDITAR`, `SET_PARTICIPANTE_ACTIVO`) está aislada en un único archivo `participantesReducer.ts`, mejorando la escalabilidad y el mantenimiento del código.

---

## ⚙️ Estructura del Proyecto

El proyecto está dividido en dos partes principales:

- `/src`: Contiene todo el código del frontend en React. Destacan las carpetas `/context` y `/reducers` donde reside la lógica principal del TP5.
- `/backend`: Contiene la API construida en FastAPI (`main.py`) y sus dependencias.

---

## 🚀 Instrucciones para Ejecutar el Proyecto

### 1. Base de Datos (MySQL)
Asegúrate de tener un servidor MySQL corriendo de forma local.
1. Crea una base de datos llamada `db_participantes`.
2. Verifica que las credenciales en `backend/main.py` coincidan con tu configuración local (usuario `root`, contraseña vacía por defecto).

### 2. Levantar el Backend (FastAPI)
Abre una terminal, navega a la carpeta `/backend` y ejecuta:

```bash
# 1. Crear el entorno virtual (si no existe)
python -m venv venv

# 2. Activar el entorno virtual
# En Windows:
venv\Scripts\activate
# En Mac/Linux:
source venv/bin/activate

# 3. Instalar las dependencias
pip install -r requirements.txt

# 4. Iniciar el servidor
uvicorn main:app --reload
La API estará corriendo en http://localhost:8000.

3. Levantar el Frontend (React + Vite)
Abre una nueva terminal en la raíz del proyecto y ejecuta:

Bash
# 1. Instalar las dependencias de Node
pnpm install

# 2. Levantar el servidor de desarrollo
pnpm run dev
La aplicación estará disponible en http://localhost:5173.

Desarrollado por Sofia Raia 👩‍💻