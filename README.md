# Prueba Técnica Backend - BOXFUL

Backend desarrollado con NestJS para la gestión de usuarios, autenticación y órdenes de envío.

---

# Instrucciones de Instalación antes de su uso

Este proyecto requiere algunas configuraciones iniciales para ejecutarse correctamente.

---

# 1. Instalación de dependencias

Instalar las dependencias del proyecto ejecutando el siguiente comando en la raíz del proyecto:

```bash
npm install
```

---

# 2. Configuración de variables de entorno

En la raíz del proyecto crear un archivo llamado `.env`

```
Este debe de contener lo siguiente
DATABASE_URL=mongodb://martinezantho:test12345@ac-oaso6jp-shard-00-00.ddphvn9.mongodb.net:27017,ac-oaso6jp-shard-00-01.ddphvn9.mongodb.net:27017,ac-oaso6jp-shard-00-02.ddphvn9.mongodb.net:27017/fullstackdb?ssl=true&replicaSet=atlas-ysxdlw-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0

JWT_SECRET=anthonysecrettest

# 3. Ejecutar el proyecto

Una vez configuradas las variables de entorno y las dependencias instaladas, ejecutar el proyecto en modo desarrollo:

```bash
npm run start:dev
```

Aplicación disponible en:

```bash
http://localhost:3000

Primero ejecutar backend luego frontend
```

---

# Tecnologías utilizadas

- NestJS
- TypeScript
- MongoDB
- Mongoose
- JWT
- Bcrypt
- Class Validator

---

# Funcionalidades

- Registro de usuarios
- Inicio de sesión
- Autenticación JWT
- Protección de rutas
- Creación de órdenes
- Historial de órdenes
- Paginación
- Cálculo automático de:
  - Costo de envío
  - Comisión COD
  - Liquidación
- Webhook para actualización de órdenes

---
# Base de datos

Proyecto utilizando MongoDB con Mongoose.

---

# Autor

Anthony Aldair Martinez Monge
