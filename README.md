# Quinto Sol — Equipo Turquesa
Visor 3D académico en JavaScript y Canvas 2D, sin dependencias.

## Ejecutar
Clonar por SSH: `git clone git@github.com:tarsisuinavn-lang/Quinto_Sol-Turquesa.git`.
Abrir la carpeta en Visual Studio Code y ejecutar index.html con Live Server.

## Funciones y responsabilidades asignadas
- Líder: visor, perspectiva, animación y pirámide.
- Oscar: rotación X/Y/Z, teclado, ratón y daga.
- Brandon: traslación, escala, selector y cofre.
- Emma: sol paramétrico, radio y número de rayos.
Los módulos de apoyo e integración se prepararon desde la cuenta de Oscar; esta distribución describe responsabilidades, no acredita autoría individual de commits.

## Matemáticas
Rotación X, Y, Z seguida de escala uniforme y traslación. Perspectiva: factor=720/(8+z). Sol: theta=i*pi/N, radio alternado R y 0.68R, vértices (r*cos(theta),r*sin(theta),±0.12). Véase figuras/README-sol.md.

## Pruebas manuales
Seleccionar las cuatro figuras, girar con ratón y teclado, mover los sliders X/Y/Z y escala, seleccionar el sol y variar radio y rayos, cambiar de figura y volver al sol, pulsar Restablecer todo. Pendiente confirmar estas pruebas en navegador para esta versión.
