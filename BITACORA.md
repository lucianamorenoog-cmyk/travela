
# Bitácora de pruebas y errores – Travela

## Registro de errores

### Error 1. Validación de campos vacíos en el formulario

- **Problema identificado:** El formulario podría permitir el envío de información sin completar todos los campos obligatorios.
- **Causa:** Ausencia de una validación que compruebe que los campos requeridos tengan información.
- **Solución propuesta:** Implementar validaciones con JavaScript para comprobar que los campos obligatorios estén completos antes de procesar el formulario.
- **Prueba:** Intentar enviar el formulario dejando uno o varios campos vacíos.
- **Resultado esperado:** El sistema debe impedir el envío y mostrar un mensaje indicando que se deben completar los campos obligatorios.
- **Estado:** Pendiente de verificación.
