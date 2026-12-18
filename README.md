# Travela

Plataforma web para explorar destinos turísticos y organizar una lista personal de lugares por conocer. Proyecto final de un curso básico de programación.

## Persona usuaria y necesidad
Personas que disfrutan viajar y quieren descubrir destinos y organizar sus próximos viajes. Travela ofrece una forma sencilla de explorar destinos y guardar los que quieren conocer.

## Las dos tareas principales
1. Buscar y filtrar destinos para consultar sus características y recomendaciones.
2. Agregar nuevos destinos al catálogo y organizarlos como favoritos o pendientes de visitar.

## Tecnologías
HTML5, CSS3 y JavaScript vanilla. Fuente Lexend (Google Fonts). Sin frameworks ni servidor.

## Cómo abrir y usar la página
1. Abre la carpeta `travela` en VS Code.
2. Abre `index.html` con la extensión Live Server (clic derecho > *Open with Live Server*) o haz doble clic en el archivo.
3. Inicia sesión con la cuenta de demostración.

## Credenciales de demostración
- Correo: `demo@travela.com`
- Contraseña: `Travela123!`

El inicio de sesión es **solo una simulación educativa**. No hay autenticación real, servidor ni base de datos.

## Funcionalidades
- Inicio de sesión simulado con validaciones y cierre de sesión.
- Barra lateral persistente (barra inferior en móvil).
- Catálogo con 6 destinos, buscador (evento `input` + `filter()`) y filtros por categoría y país.
- Ficha de destino con lugares imprescindibles y gastronomía (solo si existe).
- Formulario para agregar destinos con validaciones y control de duplicados.
- Favoritos y pendientes independientes.

## Fotografías
Coloca las fotos en una carpeta `img/` con estos nombres: `cartagena.jpg`, `cancun.jpg`, `cusco.jpg`, `tokio.jpg`, `torres-del-paine.jpg`, `roma.jpg`. Usa imágenes con licencia libre (por ejemplo Unsplash o Wikimedia Commons) y anota su autoría aquí. Si falta una foto, se muestra una imagen genérica identificada.

## Capturas de pantalla
<!-- Agrega aquí tus capturas: -->
- Inicio de sesión (1280px): _pendiente_
- Explorar (1280px): _pendiente_
- Explorar (375px): _pendiente_
- Ficha de destino: _pendiente_
- Agregar destino: _pendiente_

## Limitaciones
- No incluye mapas ni fotografías automáticas para destinos nuevos.
- El inicio de sesión es una simulación educativa; no existe autenticación real ni protección de cuentas.
- Los destinos agregados no se pueden editar ni eliminar.
- Los datos no se comparten entre dispositivos.

## Cómo se guardan los datos
Con `localStorage`: destinos agregados, favoritos y pendientes. **Los datos solo permanecen en este navegador** y se pierden si se borran los datos del sitio. No se guardan contraseñas.

## Publicación en GitHub Pages
Estado: **pendiente de publicar**.

1. Crea un repositorio en GitHub (por ejemplo `travela`).
2. Sube los archivos: `git init`, `git add .`, `git commit -m "Agrega estructura inicial de Travela"`, `git branch -M main`, `git remote add origin <URL>`, `git push -u origin main`.
3. Usa commits claros, con verbos en infinitivo o presente (por ejemplo "Agrega validación del formulario").
4. Crea una rama: `git checkout -b funcion-favoritos`.
5. Sube la rama (`git push -u origin funcion-favoritos`) y abre un Pull Request en GitHub. Pide que otra persona lo revise y lo apruebe antes de fusionarlo con `main`.
6. Activa GitHub Pages: *Settings > Pages > Deploy from a branch > main / (root) > Save*.
7. Espera unos minutos, abre la URL que indica GitHub y comprueba: carga de estilos, fuente, imágenes, inicio de sesión y formulario.

Todas las rutas del proyecto son relativas, por lo que funciona dentro de un repositorio.

## Uso de inteligencia artificial
Se usó Claude como apoyo para generar y explicar el código. Consulta el detalle en `IA.md`.