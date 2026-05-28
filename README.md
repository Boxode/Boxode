Boxode — Sitio web

Descripción
--------

Boxode es el sitio web corporativo y de producto construido con Next.js y TypeScript. Está diseñado como una plataforma modular y accesible para mostrar servicios, tecnologías y recursos de la compañía. El repositorio contiene una arquitectura basada en componentes reutilizables, un sistema de diseño y utilidades para optimizar rendimiento y experiencia de usuario.

Demo
----

Una versión desplegada del sitio puede publicarse en plataformas como Vercel o Netlify. Para ejecutar una copia localmente, sigue los pasos en la sección "Instalación y ejecución".

Tecnologías principales
----------------------

- Next.js
- React
- TypeScript
- Tailwind CSS
- pnpm

Estructura del proyecto (resumen)
---------------------------------

El código fuente principal se encuentra en `src/` y está organizado por módulos. Los puntos relevantes:

- `src/app/`: rutas de la aplicación y estilos globales.
- `src/modules/core/`: componentes reutilizables, sistema de diseño y utilidades.
- `public/`: activos estáticos (imágenes, fuentes, svg).

Instalación y ejecución local
----------------------------

Clona el repositorio e instala dependencias:

```bash
pnpm install
```

Para ejecutar el servidor de desarrollo:

```bash
pnpm dev
```

Para construir y ejecutar en modo producción:

```bash
pnpm build
pnpm start
```

Scripts útiles
--------------

- `pnpm dev` — servidor de desarrollo.
- `pnpm build` — genera la versión de producción.
- `pnpm start` — ejecuta la app de producción.
- `pnpm lint` — ejecuta linter (si está configurado).

Despliegue
---------

Recomendamos desplegar en Vercel para integración continua con Next.js. Opciones:

- Conectar el repositorio en Vercel y usar el comando de build `pnpm build`.
- Configurar variables de entorno en la plataforma de despliegue según sea necesario.

Buenas prácticas y accesibilidad
-------------------------------

- Mantener componentes pequeños y reutilizables en `src/modules/core/components`.
- Añadir pruebas y revisar accesibilidad (a11y) en cambios significativos.
- Optimizar imágenes y recursos estáticos en `public/`.

Contribuciones
--------------

Las contribuciones son bienvenidas. Por favor:

1. Abre un issue describiendo el cambio o la mejora.
2. Crea una rama con un nombre claro (`feat/`, `fix/`, `chore/`).
3. Envía un pull request con una descripción clara y capturas si aplica.

Licencia y contacto
-------------------

Indica aquí la licencia del proyecto (por ejemplo, MIT) y un contacto para consultas: correo@ejemplo.com.

Más información
----------------

Revisa el código en `src/` para entender las convenciones y el sistema de diseño. Si quieres, puedo generar una versión en inglés o añadir secciones específicas (deploy preview, checklist de PR, plantillas de issues).
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).
