# Peleas de Kaijus

**Peleas de Kaijus** es un juego de combate 3D para navegador donde controlas dinosaurios inventados dentro de una gran llanura con vegetación, enemigos salvajes y efectos visuales estilo anime.

El protagonista inicial es **Abanix**. Cada combate se desarrolla contra el dinosaurio más cercano o contra los rivales presentes en el escenario. Puede mejorar tu dinosaurio, comprar nuevas criaturas y personalizar tu forma de pelear.

## Características

- Arena 3D con vegetación animada, niebla y entorno paisajístico.
- Dinosaurios controlables con modelos creados mediante formas geométricas.
- Combate en tiempo real contra Cuernofuego y otros dinosaurios.
- Camuflaje automático al permanecer entre la hierba.
- Cambio entre cámara en primera persona y tercera persona.
- Tienda con cuatro dinosaurios seleccionables.
- Monedas obtenidas al derrotar rivales.
- Guardado local del progreso mediante `localStorage`.
- Guardado opcional mediante la API de Claude cuando esta esté disponible.
- Controles táctiles, teclado y mando compatibles.
- Sonido generado desde el propio navegador.
- Diseño adaptable para escritorio y dispositivos móviles.

## Dinosaurios

| Dinosaurio | Vida | Ataque adicional | Ataques especiales |
| --- | ---: | ---: | --- |
| Abanix | 100 | 0 | Mordida y veneno |
| Frondario | 120 | 2 | Ataques con savia y lianas |
| Rocadón | 160 | 4 | Ataques con rocas y terremotos |
| Brasarón | 150 | 9 | Ataques de fuego y magma |

El progreso de monedas, dinosaurios desbloqueados y selección actual se conserva entre partidas.

## Cómo jugar

1. Abre `Peleas_de_Kaijus.html` en un navegador moderno.
2. Mantén una conexión a Internet para cargar Three.js desde CDN.
3. Muévete por la llanura y acércate al rival más cercano.
4. Usa los botones de ataque para reducir su vida.
5. Derrota al rival y gana monedas para desbloquear nuevos dinosaurios.

Para empezar un ataque, debes estar a una distancia adecuada. Los ataques especiales tienen rangos mayores y algunos requieren un tiempo de recarga.

## Controles

### Escritorio

| Acción | Control |
| --- | --- |
| Moverse | Joystick táctil, flechas direccionales o joystick izquierdo del mando |
| Girar la cámara | Joystick derecho, `A` y `D` |
| Saltar | Botón **Saltar** o barra espaciadora |
| Cambiar cámara | Botón **Ver en tercera persona** |
| Abrir tienda | Botón **Tienda** |
| Activar o desactivar sonido | Botón **Sonido** |
| Pantalla completa | Botón **Pantalla completa** |

En el mando, el primer botón sirve para saltar y los siguientes activan los seis ataques.

### Dispositivos táctiles

- Usa el joystick izquierdo para moverte.
- Usa el joystick derecho para girar la cámara.
- Pulsa los botones **Morder**, **Veneno**, **Coletazo**, **Embestir**, **Salto crítico** y **Zarpazo** para atacar.

## Ataques

- **Morder:** mordida rápida.
- **Veneno:** proyectil venenoso con posibilidad de daño continuo.
- **Coletazo:** ataque lateral usando la cola.
- **Embestir:** carga contra el rival.
- **Salto crítico:** ataque especial de gran daño con tiempo de recarga.
- **Zarpazo:** ataque con garras y alcance cercano.

Los dinosaurios alternativos pueden mostrar nombres de ataque diferentes, aunque conservan los mismos controles y funciones generales.

## Ejecutar el juego

No necesita instalación ni compilación. Puedes ejecutarlo directamente desde el archivo:

```text
Peleas_de_Kaijus.html
```

Para una ejecución local más estable, puedes iniciar un servidor HTTP desde la raíz del proyecto:

```powershell
python -m http.server 8000
```

Después, abre:

```text
http://localhost:8000/Peleas_de_Kaijus.html
```

## Tecnologías

- HTML5
- CSS
- JavaScript
- Three.js r128
- Web Audio API
- API de Gamepad
- `localStorage`
