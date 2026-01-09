# Wavelength - Juego Offline

## 🎮 Cambios Implementados

### Semicírculo Interactivo
- **Toque directo**: El jugador ahora toca directamente sobre el semicírculo para elegir su estimación (0-100)
- **Gradiente visual**: Semicírculo con gradiente de colores (lila a celeste) como en las imágenes de referencia
- **Etiquetas estilizadas**: Labels flotantes con fondo blanco semi-transparente
- **Flecha rosa**: Indicador visual en color rosa (#FF6B9D)

### Flujo del Juego

#### 1. Pantalla Home
- Fondo con gradiente suave (lila superior, celeste inferior)
- Título "Wavelength" en azul (#7B8AFF)
- Ronda y Puntos visibles
- Tarjeta de bienvenida con botón "Comenzar Juego"

#### 2. Fase: Da una Pista (Jugador 1)
- Semicírculo muestra la posición secreta aleatoria
- Flecha visible apuntando a la posición correcta
- Número visible debajo del semicírculo
- Input de texto para escribir la pista
- Botón "Enviar Pista"

#### 3. Fase: Girar
- Después de enviar la pista, el semicírculo se cubre con overlay oscuro
- La flecha desaparece
- Botón "Girar" para pasar al siguiente jugador

#### 4. Fase: Adivinanza (Jugador 2)
- El semicírculo se vuelve **interactivo**
- El jugador toca sobre el semicírculo para elegir la posición
- La flecha se mueve según donde toque
- Texto: "Toca sobre el semicírculo para elegir la posición"
- Botón "Revelar" para mostrar el resultado

#### 5. Fase: Resultado
- Se muestra un Alert con:
  - Posición real
  - Elección del jugador
  - Puntos ganados (100 - distancia)
- Ambas posiciones visibles
- Opciones: "Siguiente Ronda" o "Volver al inicio"

## 🎨 Paleta de Colores

- **Gradiente fondo**: `#CDB4FF` → `#A8E6FF`
- **Gradiente semicírculo**: `#C8A5FF` → `#A8E6FF`
- **Texto principal**: `#7B8AFF`
- **Flecha**: `#FF6B9D` (rosa)
- **Botones**: `#A8B3FF`
- **Labels**: `#6B7AFF` sobre fondo blanco semi-transparente

## 📦 Dependencias Agregadas

```bash
npx expo install expo-linear-gradient
```

## 🚀 Cómo Usar

1. Instalar dependencias:
```bash
npm install
```

2. Iniciar Expo:
```bash
npx expo start
```

3. Abrir en simulador o Expo Go

## 🎯 Características Principales

- ✅ 100% Offline
- ✅ Sin backend
- ✅ Tarjetas definidas localmente
- ✅ Semicírculo interactivo con toque directo
- ✅ Sistema de puntos basado en precisión
- ✅ Múltiples rondas
- ✅ Diseño inspirado en las imágenes de referencia

## 📝 Archivos Modificados

- `components/semicircle.tsx` - Componente semicírculo con interactividad
- `app/juego.tsx` - Lógica del juego y fases
- `app/(tabs)/index.tsx` - Pantalla Home
- `app/_layout.tsx` - Navegación
- `src/data/tarjetas.js` - Array de tarjetas

## 🔄 Flujo de Estados

```
inicio → pista → girar → adivinanza → resultado → siguiente ronda
```

## 🎲 Sistema de Puntuación

```javascript
puntos = max(0, 100 - distancia_absoluta)
```

Donde `distancia_absoluta = |posición_elegida - posición_real|`

## 📱 Probado en

- iOS Simulator
- Expo Go (móvil)
- Web (navegador)
