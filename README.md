# Feed Studio

Planificador de Instagram para celular, tablet y computadora. Interfaz clara y oscura, perfil editable, destacadas, fotos, carruseles, reels, recortes, captions y versiones duplicables.

## Abrir la app

Publicá esta carpeta en un alojamiento HTTPS que sirva archivos estáticos. No requiere compilación, dependencias, base de datos remota ni claves. También podés probarla localmente con `python3 -m http.server 8080` y abrir `http://localhost:8080`. Abrir `index.html` con `file://` puede impedir el guardado y la instalación.

## Archivos

- `index.html` contiene el punto de entrada.
- `app.js` implementa el planificador y el almacenamiento local.
- `style.css` contiene los temas claro y oscuro.
- `manifest.webmanifest` define la app instalable.
- `install.js` ofrece la instalación cuando el navegador la admite.
- `sw.js` permite abrir la herramienta sin conexión después de la primera carga correcta.
- `icons/` contiene el ícono de cuatro cuadrados y los tamaños para instalación.

## Crear el repositorio

1. Creá un repositorio llamado `feed-studio` en tu cuenta de GitHub. Para conservar privado el código, elegí **Private**.
2. Subí el contenido de esta carpeta conservando la carpeta `icons/`.
3. Guardá los cambios en la rama principal.

## Publicar en Vercel

1. Descomprimí este ZIP. En GitHub creá un repositorio privado `feed-studio`.
2. En el repositorio elegí Add file → Upload files. Arrastrá TODO el contenido de `feed-studio`, incluida la carpeta `icons`, y guardá con Commit changes. `index.html` debe quedar directamente en la raíz del repositorio, no dentro de otra carpeta. No subas el ZIP ni fotos personales.
3. En Vercel, iniciá sesión con GitHub. Elegí Add New → Project e importá `feed-studio`. Si no aparece, habilitá el acceso de Vercel a ese repositorio.
4. Configuración: Framework Preset `Other`; Root Directory la raíz del repositorio; Build Command vacío; Output Directory `.`; sin variables de entorno. El archivo `vercel.json` ya contiene la configuración estática.
5. Elegí Deploy. Abrí la URL HTTPS que te asigne Vercel. No hace falta comprar dominio ni instalar dependencias.
6. Las siguientes modificaciones que subas a la rama principal generan un nuevo despliegue.

### Acceso y privacidad

Un repositorio privado NO vuelve privada la web. Para restringir también el sitio, en Vercel abrí Security → Deployment Protection, activá Vercel Authentication y elegí All Deployments. Según el anuncio oficial más reciente, esta opción incluye producción en todos los planes sin costo adicional. No uses Standard Protection para acceso exclusivo, porque deja el dominio de producción público. Revisá el ajuste antes de usar el sitio y comprobá desde una ventana de incógnito que te pida iniciar sesión. No crees enlaces de acceso compartido ni excepciones públicas. La instalación de la PWA no añade contraseña ni reemplaza esa protección; en un dispositivo que ya tenga la app y datos guardados puede seguir funcionando offline.

Referencia actualizada: https://vercel.com/changelog/protect-production-deployments-for-free-on-every-plan

Las fotos y los borradores de Feed Studio siguen siendo locales en cada navegador incluso si el programa se aloja públicamente: no se suben a GitHub ni a Vercel. No subas exportaciones de tus versiones al repositorio.

Documentación oficial: https://vercel.com/docs/builds/configure-a-build y https://vercel.com/docs/deployment-protection

## Instalar

En Android, abrí la URL HTTPS desde Chrome o Samsung Internet. Usá **Instalar** o **Añadir a pantalla de inicio** desde el menú del navegador. En iPhone/iPad, abrí la URL en Safari y usá **Compartir → Añadir a pantalla de inicio**. La disponibilidad y los nombres exactos dependen del navegador. La primera carga requiere conexión.

## Cargar archivos

Los botones de fotos usan controles nativos de archivo directamente dentro de la pantalla activa. Para una publicación, elegí el archivo, ajustá su recorte, tocá **Siguiente**, escribí el pie y elegí **Agregar al feed**. Una imagen cuya codificación no sea compatible con el navegador puede necesitar convertirse a JPG, PNG o WebP. La app muestra un mensaje si falla la lectura o el guardado.

## Tus datos

Las fotos, videos, textos y versiones se guardan en IndexedDB del navegador. La app no tiene un servidor para recibirlos. El service worker almacena exclusivamente los archivos de la herramienta indicados en `sw.js` y nunca guarda las imágenes que cargás. El alojamiento puede registrar solicitudes de los archivos estáticos.

Cada dispositivo y cada dominio tienen su propio espacio. Los datos del sitio anterior no aparecen automáticamente en una nueva dirección. Si los necesitás, exportalos en el sitio anterior e importalos en el nuevo. Esas exportaciones contienen tus fotos y deben guardarse de forma privada.

El borrado definitivo elimina un archivo y sus referencias de todas las versiones del espacio local. Las exportaciones anteriores y copias del sistema operativo requieren su propia eliminación. Si borrás los datos del navegador, también se pierde el espacio local.

Las cifras de seguidores y seguidos siguen pendientes de una conexión autorizada con Instagram. El contador de publicaciones refleja la versión que diseñás.

## Actualizar

Reemplazá los archivos de la herramienta y cambiá el número de `CACHE` en `sw.js` cuando cambies el contenido del programa. Conservá el mismo dominio y ruta para mantener el espacio local. La app busca los recursos de la herramienta en red y usa su copia local cuando no hay conexión.
