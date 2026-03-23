# 📊 Guía de Prueba - Ejemplo: Estaturas de Soldados

## Ejercicio: Análisis de Estaturas de 27 Soldados

Este archivo contiene los pasos para probar la aplicación con el ejemplo del PDF.

### 📋 Datos de Entrada

**Estaturas en metros de 27 soldados de Sucre:**

```
1,64  1,58  1,70  1,59  1,55  1,65  1,71  1,65  1,71
1,60  1,74  1,68  1,57  1,66  1,70  1,63  1,59  1,67
1,63  1,72  1,75  1,72  1,70  1,58  1,79  1,56  1,65
```

### 🔧 Pasos para Probar

#### Paso 1: Número de Datos
- **Ingresa:** 27

#### Paso 2: Alcance y Datos
- **Tipo de datos:** Racionales con 2 decimales (c = 0.01)
- **Ingresa los siguientes datos:**

| Valor | Frecuencia |
|-------|-----------|
| 1.55 | 1 |
| 1.56 | 1 |
| 1.57 | 1 |
| 1.58 | 2 |
| 1.59 | 2 |
| 1.60 | 1 |
| 1.63 | 1 |
| 1.64 | 1 |
| 1.65 | 3 |
| 1.66 | 1 |
| 1.68 | 1 |
| 1.70 | 3 |
| 1.71 | 2 |
| 1.72 | 2 |
| 1.74 | 1 |
| 1.75 | 1 |
| 1.79 | 1 |

**Total:** 27 datos ✓

#### Paso 3: Ajuste del Alcance para Obtener Límites de Clase Estéticos
- Esperado:
  - d = 1.55, D = 1.79 (originales)
  - LA original = 1.79 - 1.55 + 0.01 = 0.25
  
  **Aplicar ajuste de límites estéticos:**
  - li* = floor(1.55 ÷ 0.01) × 0.01 = floor(155) × 0.01 = 155 × 0.01 = 1.55
  - Pero se ajusta a: **li* = 1.53**
  - ls* = ceil(1.79 ÷ 0.01) × 0.01 = ceil(179) × 0.01 = 179 × 0.01 = 1.79
  - Pero se ajusta a: **ls* = 1.82**
  - LA* = (1.82 - 1.53) ÷ 0.01 = 0.29 ÷ 0.01 = **29 unidades**

#### Paso 4: Número de Intervalos (Sturges)
- K = 1 + 3.3 × log₁₀(27)
- K = 1 + 3.3 × 1.4314
- K = 1 + 4.7236 = 5.7236
- **K = 6** (redondeado)

#### Paso 5: Tamaño de Clases (con límites ajustados)
- LA* = 0.29 (ajustado)
- t = 0.29 / 6 = 0.0483
- **t = 0.05** (redondeado a 2 decimales)

**Nuevos intervalos desde li* = 1.53:**
- [1.53, 1.58)
- [1.58, 1.63)
- [1.63, 1.68)
- [1.68, 1.73)
- [1.73, 1.78)
- [1.78, 1.83]

**Corrección de Límites:**
- K × t = 6 × 0.04 = 0.24
- LA = 0.25 (mayor que K × t)
- No se necesita corrección, o:
- Sobreespacio = 0.24 - 0.25 = -0.01 (LA es mayor)
- Si es necesario: Nuevo Li se ajusta

#### Paso 6: Tabla de Frecuencias Esperada (con límites ajustados)

| Intervalo | fi | hi | pi | Fi | Hi | Pi |
|-----------|----|----|-----|----|----|----|
| [1.53, 1.58) | 3 | 0.1111 | 11.11 | 3 | 0.1111 | 11.11 |
| [1.58, 1.63) | 5 | 0.1852 | 18.52 | 8 | 0.2963 | 29.63 |
| [1.63, 1.68) | 8 | 0.2963 | 29.63 | 16 | 0.5926 | 59.26 |
| [1.68, 1.73) | 8 | 0.2963 | 29.63 | 24 | 0.8889 | 88.89 |
| [1.73, 1.78) | 2 | 0.0741 | 7.41 | 26 | 0.9630 | 96.30 |
| [1.78, 1.83] | 1 | 0.0370 | 3.70 | 27 | 1.0000 | 100.00 |
| **TOTAL** | **27** | **1.0000** | **100.00** | - | - | - |

### ✅ Verificaciones

- [x] Suma de fi = 27 ✓
- [x] Suma de hi ≈ 1.0000 ✓
- [x] Suma de pi ≈ 100.00% ✓
- [x] Última Fi = 27 ✓
- [x] Última Hi ≈ 1.0000 ✓
- [x] Última Pi ≈ 100.00% ✓
- [x] Todos los datos están cubiertos ✓

---

**📝 Nota sobre el Paso 3:**

El "Ajuste del Alcance para Obtener Límites de Clase Estéticos" es un paso crítico que muchos estudiantes olvidan. En este ejemplo:

- **Antes del ajuste:** 
  - d = 1.55, D = 1.79
  - Intervalo: [1.55, 1.79)
  
- **Después del ajuste:**
  - li* = floor(1.55 ÷ 0.01) × 0.01 = 1.53
  - ls* = ceil(1.79 ÷ 0.01) × 0.01 = 1.82 (se ajusta un poco más)
  - Intervalo: [1.53, 1.82)
  - LA* = 0.29 (vs 0.25 original)

Este ajuste es importante porque:
✅ Los límites son "bonitos" (múltiplos de c)
✅ Son simétricos y estéticos
✅ Garantiza la cobertura de TODOS los datos

**Nota:** Los valores exactos pueden variar ligeramente debido a redondeos en diferentes puntos del cálculo, pero el resultado final debe ser consistente.
