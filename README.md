# Invitación de cumpleaños dorada

Plantilla React/Vite para una invitación de cumpleaños adaptable a teléfono y computadora.

## Personalizar texto

Edita `src/eventConfig.js`. Allí puedes cambiar nombre, fecha, hora, lugar, vestimenta, WhatsApp y todos los textos.

## Cambiar fotografías

1. Copia tus imágenes dentro de `public/images/`.
2. En `src/eventConfig.js`, cambia `heroImage` y las rutas de `photos`.
3. Ejemplo: `heroImage: "/images/mi-foto.jpg"`.

## Ejecutar

```bash
npm install
npm run dev
```

## Crear versión para Synology Web Station

```bash
npm run build
```

Copia el contenido de `dist/` a la carpeta publicada por Web Station.
