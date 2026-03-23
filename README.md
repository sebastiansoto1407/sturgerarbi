# 📊 Aplicación de Técnicas de Tablas de Frecuencia

## Descripción
Aplicación web interactiva para generar tablas de frecuencia utilizando 4 técnicas estadísticas diferentes.

## 🎯 Técnicas Implementadas

### 1. Regla de Sturges
**Fórmula:** K = 1 + 3.3 log₁₀(n)
- La técnica más común para determinar el número de intervalos
- Ideal para distribuciones normales o simétricas

### 2. Regla de la Raíz Cuadrada
**Fórmula:** K = √n
- Método simple y rápido
- Funciona bien para tamaños de muestra pequeños a medianos

### 3. Regla de Doane
**Fórmula:** K = 1 + log₂(n) + log₂(1 + |g₁|/σg₁)
- Considera la asimetría de los datos
- Ideal para distribuciones no simétricas

### 4. Regla de Scott
**Fórmula:** h = 3.5σ/n^(1/3), luego K = (D-d)/h
- Basada en la desviación estándar
- Proporciona intervalos de tamaño óptimo

## 📝 Pasos del Proceso

### Paso 1: Número de Datos (n)
Ingresa el número total de datos de tu muestra.

**Ejemplo:** Si tienes 25 datos, ingresa 25.

### Paso 2: Alcance
Ingresa los datos de forma optimizada:
- **Valor:** El número que aparece en tu muestra
- **Frecuencia:** Cuántas veces se repite ese número

**Ejemplo:**
Si tus datos son: 2, 6, 6, 8, 8, 8, 10, 10, 12...

En lugar de ingresar cada uno, ingresas:
- Valor: 2, Frecuencia: 1
- Valor: 6, Frecuencia: 2
- Valor: 8, Frecuencia: 3
- Valor: 10, Frecuencia: 2
- ...y así sucesivamente

**Tipo de datos:**
- **Enteros positivos (c = 1):** Para datos como 1, 2, 3, 4...
- **1 decimal (c = 0.1):** Para datos como 1.5, 2.3, 4.7...
- **2 decimales (c = 0.01):** Para datos como 1.25, 2.34, 4.78...
- **3 decimales (c = 0.001):** Para datos como 1.234, 2.345, 4.789...

### Paso 3: Longitud de Alcance (LA) - Ajuste de Límites Estéticos
Se calcula automáticamente usando la fórmula:
**LA = D - d + c**

Donde:
- D = Dato mayor
- d = Dato menor
- c = Constante según el tipo de datos

**✅ Ajuste del Alcance para Obtener Límites de Clase Estéticos:**

Después de calcular el alcance original, se aplica una corrección para obtener **límites de clase estéticos y múltiplos de c**:

- **li* = floor(d ÷ c) × c** (redondea ABAJO al múltiplo de c)
- **ls* = ceil(D ÷ c) × c** (redondea ARRIBA al múltiplo de c)
- **LA* = (ls* - li*) ÷ c** (recalcula con límites ajustados)

**Ejemplo:** Si d=1.55, D=1.79, c=0.01:
- li* = floor(1.55/0.01) × 0.01 = **1.53**
- ls* = ceil(1.79/0.01) × 0.01 = **1.82**
- Nuevos intervalos: [1.53, 1.82)

**¿Por qué?**
- 🎨 Límites "bonitos" y simétricos visualmente
- 🎯 Garantiza que TODOS los datos entren en los intervalos
- 📐 Los límites son múltiplos exactos de c

### Paso 4: Número de Intervalos (K)
Se calcula según la técnica seleccionada:
- **Sturges:** K = 1 + 3.3 log(n)
- **Raíz:** K = √n
- **Doane:** K = 1 + log₂(n) + log₂(1 + |g₁|/σg₁)
- **Scott:** K = (D-d)/h, donde h = 3.5σ/n^(1/3)

### Paso 5: Tamaño de Clases (t)
Se calcula automáticamente usando el alcance corregido:
**t = LA* ÷ K**

Donde:
- LA* = Alcance ajustado (del Paso 3)
- K = Número de intervalos (del Paso 4)

Este valor define el ancho de cada intervalo de clase

### Paso 6: Tabla de Frecuencias
La aplicación genera automáticamente la tabla simplificada con las siguientes columnas:

| Columna | Descripción |
|---------|-------------|
| **Intervalo** | Rango del intervalo [Li, Ls) |
| **fi** | Frecuencia absoluta |
| **hi** | Frecuencia relativa (fi/n) |
| **pi** | Porcentaje (hi × 100) |
| **Fi** | Frecuencia acumulada |
| **Hi** | Frecuencia relativa acumulada |
| **Pi** | Porcentaje acumulado |

## ✅ Corrección de la Tabla

La aplicación verifica automáticamente:

1. ✅ Suma de fi = n
2. ✅ Suma de hi ≈ 1.0
3. ✅ Suma de pi ≈ 100%
4. ✅ Última Fi = n
5. ✅ Última Hi ≈ 1.0
6. ✅ Última Pi ≈ 100%
7. ✅ Todos los datos están cubiertos por los intervalos

## 🚀 Cómo Usar

1. **Abre** el archivo `index.html` en tu navegador
2. **Selecciona** la técnica que deseas usar
3. **Sigue** los pasos indicados en pantalla
4. **Ingresa** tus datos cuando se te solicite
5. **Revisa** la tabla generada y las verificaciones

## 📋 Ejemplo Completo

### Datos de ejemplo
n = 25 datos: 2, 6, 6, 8, 10, 12, 15, 15, 15, 18, 20, 20, 22, 24, 25, 28, 30, 30, 32, 35, 38, 40, 42, 45, 48

### Entrada optimizada
- 2 (1 vez)
- 6 (2 veces)
- 8 (1 vez)
- 10 (1 vez)
- ...etc

### Resultado (ejemplo con Sturges)
- n = 25
- d = 2, D = 48
- LA = 48 - 2 + 1 = 47
- **Ajuste de Límites Estéticos:**
  - li* = floor(2/1) × 1 = 2
  - ls* = ceil(48/1) × 1 = 48
  - LA* = 48 - 2 = 46
- K = 1 + 3.3 × log(25) ≈ 6 intervalos
- t = 46/6 ≈ 7.67 → 8
- Tabla con 6 intervalos generada ✓
- **Ajuste de límites aplicitado:** [2, 48) ✓

## 💡 Características

- ✨ Interfaz intuitiva y moderna
- 📱 Diseño responsive (funciona en móviles)
- 🎨 Animaciones suaves
- 🔢 Cálculos automáticos precisos
- ✅ Verificación automática de resultados
- 📊 Tabla completa con todas las columnas
- 🔄 Opción de reiniciar y hacer nuevos ejercicios

## 🛠️ Estructura de Archivos

```
tecnicastablas/
├── index.html       # Estructura de la aplicación
├── styles.css       # Estilos y diseño
├── script.js        # Lógica y cálculos
└── README.md        # Este archivo
```

## 📚 Notas Importantes

- Los intervalos se expresan como [Li, Ls), excepto el último que es [Li, Ls]
- Los redondeos se hacen según el tipo de datos (c)
- Todas las frecuencias relativas y porcentajes suman aproximadamente 1.0 y 100%
- La aplicación maneja automáticamente pequeñas diferencias por redondeo

## 👨‍💻 Autor

Desarrollado para trabajos de Estadística Computacional - UNIVALLE

---

**¡Disfruta usando la aplicación! 📊✨**
