# Eira MVP inicial

Prototipo funcional mobile-first para presentar el primer MVP de Eira al cliente.

## Abrir la demo

Opcion rapida: abrir `index.html` en el navegador.

Opcion PWA/local:

```powershell
python -m http.server 4174 --bind 127.0.0.1
```

Luego entrar a:

```text
http://127.0.0.1:4174/index.html
```

## Flujo recomendado de presentacion

1. Entrar con **Ver caso demo** para mostrar una experiencia completa.
2. Recorrer **Inicio** para explicar el core loop emocional.
3. Ir a **Apoyo**, registrar un check-in y mostrar la respuesta de Eira.
4. Usar el boton central para abrir **Guardar recuerdo**.
5. Mostrar **Memorial** como espacio de permanencia del vinculo.
6. Cerrar en **Perfil**, donde se ven metricas, interes premium y encuesta post-uso.

## Alcance incluido

- Landing/login liviano.
- Onboarding emocional.
- Memorial basico editable.
- Check-in diario con historico.
- Chat de acompanamiento simulado con limites eticos.
- Caja de recuerdos.
- Rituales breves.
- Interes premium y encuesta de validacion.
- Persistencia local en el dispositivo.
- Manifest y service worker para comportamiento PWA en HTTP local.

## Notas

La IA es simulada para demo. En una version productiva se conecta a OpenAI API con prompt etico, moderacion, limites de sesion y protocolo de derivacion.
# Eira
