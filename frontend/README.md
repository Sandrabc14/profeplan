
# 📚 ProfePlan

ProfePlan es una plataforma web diseñada para digitalizar y centralizar la gestión académica del profesorado, facilitando la organización del aula y el seguimiento del alumnado.

---

## 🚀 Funcionalidades principales

- 🔐 Autenticación segura mediante JWT
- 👨‍🎓 Gestión de alumnos (CRUD)
- 📊 Registro de notas y seguimiento académico
- 🏥 Información relevante (alergias, datos médicos)
- 📅 Calendario de eventos y tareas
- 📝 Gestión de tutorías con familias

---

## 🛠️ Tecnologías utilizadas

### Frontend
- HTML5
- CSS3
- JavaScript (ES6)

### Backend
- Node.js
- Express.js

### Base de datos
- MySQL

### Seguridad
- JSON Web Tokens (JWT)

---

## 📁 Estructura del proyecto
/frontend
├── html
├── css
└── js

/backend
├── routes
├── controllers
├── models
└── config

/database
└── scripts SQL


---

## ⚙️ Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/Sandrabc14/profeplan.git

2. Instalar dependencias:
 npm install

3. Configurar variables de entorno:
Crear archivo .env
Añadir:
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=*****
DB_NAME=profeplan
JWT_SECRET=*****

4. Iniciar el servidor:
npm start
--- 

▶️ Uso
- Acceder a la aplicación desde el navegador
- Iniciar sesión con usuario registrado
- Gestionar alumnos, notas y tareas desde el panel principal

🧪 Pruebas
- Validación de login
- Pruebas CRUD de alumnos
- Comprobación de rutas protegidas
- Testeo de API mediante Postman

📈 Control de versiones

El proyecto ha sido desarrollado utilizando Git, permitiendo:

- Seguimiento de cambios
- Control de versiones
- Organización del desarrollo por fases


🔮 Mejoras futuras
- Portal para familias
- Sistema de mensajería interna
- Notificaciones en tiempo real
- Generación automática de informes

👩‍💻 Autora
Sandra Barba Ciudad