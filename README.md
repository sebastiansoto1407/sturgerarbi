# Aplicación de Técnicas de Tablas de Frecuencia

## Descripción
Aplicación web interactiva para construir tablas de frecuencia con 4 técnicas:
- Regla de Sturges
- Técnica de Distribución Arbitraria
- Técnica de Inspección Simple
- Técnica del Máximo Entero

## Técnicas Implementadas

### 1. Regla de Sturges
Fórmula:

K = ceil(1 + 3.3 * log10(n))

Dónde:
- n: número total de datos
- K: número de clases

Uso recomendado:
- Muestras de tamaño pequeño a mediano
- Distribuciones aproximadamente simétricas

### 2. Técnica de Distribución Arbitraria
Regla:
- K se fija de forma manual según el criterio del curso o del analista.

Ejemplo:
- Si el docente indica 6 clases, entonces K = 6.

Uso recomendado:
- Cuando el ejercicio pide explícitamente un número de clases
- Cuando se quiere comparar tablas con un mismo K

### 3. Técnica de Inspección Simple
Regla:
- Se propone un K inicial por observación y luego se ajusta.
- Suele tomarse como referencia inicial sqrt(n), pero es editable.

Ejemplo:
- n = 27
- sqrt(27) = 5.19
- Se puede iniciar con K = 5 o K = 6, según claridad de la tabla

Uso recomendado:
- Actividades prácticas donde se prioriza interpretación visual
- Casos en los que se revisa la forma de la distribución

### 4. Técnica del Máximo Entero
Fórmula:

K = ceil(sqrt(n))

Dónde:
- n: número total de datos
- K: número de clases redondeado al entero superior

Uso recomendado:
- Método rápido y consistente cuando no se usa Sturges

## Pasos del Proceso (para las 4 técnicas)

### Paso 1: Número de Datos
- Ingresar n (total de observaciones).

### Paso 2: Captura de Datos y Alcance Básico
- Ingresar pares Valor-Frecuencia.
- Verificar que suma(fi) = n.
- Identificar:
  - d: dato menor
  - D: dato mayor
- Elegir c según precisión:
  - c = 1, 0.1, 0.01 o 0.001

### Paso 3: Longitud de Alcance
Se calcula:

LA = D - d + c

Nota:
- En esta app, este paso calcula solo LA base.
- La corrección de límites se aplica en el Paso 5.

### Paso 4: Número de Clases K
Se obtiene K según técnica:
- Sturges: K = ceil(1 + 3.3 * log10(n))
- Distribución Arbitraria: K manual
- Inspección Simple: K sugerido y ajustable
- Máximo Entero: K = ceil(sqrt(n))

### Paso 5: Tamaño de Clase y Corrección por Sobreespacio
1. Calcular amplitud preliminar:

   t_real = LA / K

2. Redondear t al siguiente múltiplo de c:

   t = ceil(t_real / c) * c

3. Calcular sobreespacio:

   S = K * t - LA

4. Si S > 0, distribuir entre límite inferior y superior:
- Parte baja = floor((S/2)/c) * c
- Parte alta = S - Parte baja

5. Ajustar rango de trabajo:
- Li* = d - Parte baja
- Ls* = D + Parte alta

Resultado:
- Se obtiene un rango limpio que permite intervalos homogéneos y sin dejar datos fuera.

### Paso 6: Tabla de Frecuencias
Construir intervalos consecutivos de ancho t desde Li* hasta Ls*:
- [Li, Ls) para clases intermedias
- Última clase puede cerrarse a derecha [Li, Ls]

Calcular columnas:
- fi: frecuencia absoluta
- hi = fi / n
- pi = hi * 100
- Fi: acumulada absoluta
- Hi: acumulada relativa
- Pi: acumulada porcentual

## Por Qué Se Aplica la Corrección
- Evita que el redondeo de t genere huecos o desajustes.
- Mantiene clases de igual amplitud.
- Garantiza cobertura completa de los datos.
- Produce límites más claros para trabajar en clase.

Importante:
- Siempre se debe revisar S.
- La corrección se aplica cuando S > 0.
- Si S = 0, no se requiere ajuste adicional.

## Ejemplo Breve (como en clase)
Datos:
- d = 1.55
- D = 1.79
- c = 0.01
- K = 6

Cálculo:
- LA = 1.79 - 1.55 + 0.01 = 0.25
- t_real = 0.25 / 6 = 0.0416...
- t = 0.05
- S = 6 * 0.05 - 0.25 = 0.05
- Parte baja = 0.02
- Parte alta = 0.03
- Li* = 1.55 - 0.02 = 1.53
- Ls* = 1.79 + 0.03 = 1.82 (tope operativo hasta 1.83 por suma de intervalos)

Intervalos:
- [1.53, 1.58)
- [1.58, 1.63)
- [1.63, 1.68)
- [1.68, 1.73)
- [1.73, 1.78)
- [1.78, 1.83)

## Verificaciones Finales
La tabla debe cumplir:
- suma(fi) = n
- suma(hi) ≈ 1
- suma(pi) ≈ 100
- último Fi = n
- último Hi ≈ 1
- último Pi ≈ 100

## Archivos del Proyecto
- index.html
- styles.css
- script.js
- README.md
