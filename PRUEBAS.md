# Pruebas de Travela

Los resultados observados están **pendientes**: complétalos cuando ejecutes cada prueba.

| # | Funcionalidad probada | Entrada utilizada | Resultado esperado | Resultado observado | Estado |
|---|---|---|---|---|---|
| 1 | Formulario vacío | Enviar "Agregar destino" sin datos | Mensaje que indica campos vacíos y no se agrega nada | _Pendiente_ | Pendiente |
| 2 | Registro válido | Nombre: Lima, País: Perú, Categoría: Ciudad, Lugares: Miraflores, Centro histórico | Aparece "Lima" en Explorar con imagen genérica y lugares | _Pendiente_ | Pendiente |
| 3 | Formato inválido | Nombre: `<<<>>>`, resto válido | Mensaje de caracteres no permitidos | _Pendiente_ | Pendiente |
| 4 | Destino repetido | Repetir "Roma" / "Italia" (también "roma" / "ITALIA") | Mensaje de destino existente y no se duplica | _Pendiente_ | Pendiente |
| 5 | Inicio de sesión correcto | demo@travela.com / Travela123! | Se muestra la aplicación con la barra lateral | _Pendiente_ | Pendiente |
| 6 | Inicio de sesión incorrecto | demo@travela.com / clave errónea | Mensaje de credenciales incorrectas | _Pendiente_ | Pendiente |
| 7 | Inicio de sesión: campos vacíos y correo inválido | Vacío; luego "demo.com" | Mensajes distintos para cada caso | _Pendiente_ | Pendiente |
| 8 | Buscador | Escribir "per" | Solo aparece Cusco; el contador se actualiza | _Pendiente_ | Pendiente |
| 9 | Filtros | Categoría Playa; país México | Solo aparece Cancún | _Pendiente_ | Pendiente |
| 10 | Favoritos | Marcar y quitar "Tokio" | Aparece y desaparece en Mis favoritos | _Pendiente_ | Pendiente |
| 11 | Pendientes | Marcar y quitar "Roma" | Aparece y desaparece en Pendientes; es independiente de favoritos | _Pendiente_ | Pendiente |
| 12 | Ficha sin gastronomía | Abrir "Torres del Paine" | No se muestra la sección de gastronomía | _Pendiente_ | Pendiente |
| 13 | Persistencia | Agregar destino y recargar | Destino, favoritos y pendientes siguen ahí | _Pendiente_ | Pendiente |
| 14 | Cerrar sesión | Clic en "Cerrar sesión" | Vuelve a la pantalla de inicio de sesión | _Pendiente_ | Pendiente |
| 15 | Diseño adaptable | Probar en 375px y 1280px con DevTools | Barra inferior en 375px, lateral en 1280px, sin desbordes | _Pendiente_ | Pendiente |