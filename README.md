# Puntada

Lector de patrones de tejido para **dos agujas y crochet**, en español. Pegas un patrón en inglés (por ejemplo, de Ravelry) y Puntada:

- lo explica **vuelta por vuelta**, dividido en pasos que se marcan al terminarlos;
- **cuenta los puntos** de cada vuelta y avisa si algo no cuadra;
- dibuja el **gráfico** (rectangular, circular o en cuadrado para granny squares) y una vista previa del tejido;
- incluye un **diccionario** de 44 puntos y puntillas con alias regionales (Colombia por defecto);
- ayuda a **identificar un punto** con preguntas guiadas o analizando una foto, **sin IA**: todo se calcula en el teléfono.

Funciona **sin conexión** una vez instalada, y los patrones nunca salen del dispositivo.

## Abrir e instalar

Dirección de la app: **https://aurangh.github.io/Puntada/**

**Android (Chrome):** abre la dirección → menú ⋮ → **Instalar app** (o «Añadir a pantalla de inicio»).

**iPhone o iPad (Safari):** abre la dirección → botón **Compartir** → **Añadir a pantalla de inicio**.

Después se abre como cualquier app, a pantalla completa y sin conexión. Cuando hay una versión nueva, se carga sola la próxima vez que se abre con internet.

## Cómo se usa

1. **Diccionario** → elige un punto → **Tejer este punto**. O en **Patrón → Editar patrón**, pega tu patrón (una vuelta por línea).
2. En **Tejer**, toca el **gráfico** para avanzar punto a punto (al tocar el último, pasa sola a la vuelta siguiente; «Deshacer» corrige un toque de más), o toca cada paso al terminarlo. Las repeticiones tienen su propio contador. Desliza a los lados o usa los botones de abajo para cambiar de vuelta.
3. **Pantalla encendida** evita que el teléfono se apague mientras tejes.
4. **Identificar → Analizar una foto**: elige la técnica, toma o elige una foto, marca una zona arrastrando el dedo y pulsa **Analizar**.

## Estado (v0.4)

- Patrones en inglés con términos US o UK (se detectan). Todavía no lee patrones escritos en español ni PDF.
- Reconocimiento por foto: solo la regla del **granny square** está probada; el resto son pistas provisionales hasta calibrar con fotos planas y de cerca.

## Desarrollo

La app es un único `index.html` generado a partir de `src/`:

```
src/engine.js   analizador de patrones y conteo de puntos
src/app.js      interfaz, diccionario, gráficos, modo tejer
src/vision.js   reconocimiento por foto (visión por computador clásica)
src/ui.html     estructura y estilos
```

```
python3 build.py                    # regenera index.html
node tests/dictionary.test.js       # comprueba los 44 patrones del diccionario
```

Al publicar una versión nueva, cambia `VERSION` en `sw.js` para que los teléfonos actualicen la copia sin conexión.
