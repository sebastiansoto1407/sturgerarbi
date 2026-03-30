// Variables globales
let tecnicaActual = '';
let datosEjercicio = {
    n: 0,
    datos: [],
    c: 1,
    dMenor: 0,
    dMayor: 0,
    LA: 0,
    K: 0,
    t: 0,
    intervalos: []
};

// Seleccionar técnica
function seleccionarTecnica(tecnica) {
    tecnicaActual = tecnica;
    document.getElementById('menu-principal').style.display = 'none';
    document.getElementById('contenedor-ejercicio').style.display = 'block';
    
    const titulos = {
        'sturges': '📊 Regla de Sturges',
        'arbitraria': '📊 Técnica de Distribución Arbitraria',
        'inspeccion': '📊 Técnica de Inspección Simple',
        'maximo-entero': '📊 Técnica del Máximo Entero'
    };
    
    document.getElementById('titulo-tecnica').textContent = titulos[tecnica];
    resetearDatos();
}

// Volver al menú
function volverMenu() {
    document.getElementById('contenedor-ejercicio').style.display = 'none';
    document.getElementById('menu-principal').style.display = 'grid';
    resetearDatos();
    ocultarTodosPasos();
}

// Volver a paso anterior
function volverPaso(numeroPaso) {
    // Ocultar todos los pasos
    for (let i = 1; i <= 6; i++) {
        document.getElementById('paso' + i).style.display = 'none';
    }
    // Mostrar el paso anterior
    document.getElementById('paso' + numeroPaso).style.display = 'block';
    document.getElementById('paso' + numeroPaso).scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Resetear datos
function resetearDatos() {
    datosEjercicio = {
        n: 0,
        datos: [],
        c: 1,
        dMenor: 0,
        dMayor: 0,
        LA: 0,
        K: 0,
        t: 0,
        intervalos: [],
        sobreespacio: 0,
        liAjustado: 0,
        lsAjustada: 0,
        datosExpandidos: []
    };
    
    document.getElementById('input-n').value = '';
    document.getElementById('tipo-datos').value = '1';
    
    const inputDatos = document.querySelector('.input-datos');
    inputDatos.innerHTML = `
        <div class="fila-dato">
            <input type="number" class="input-valor" placeholder="Valor" step="any">
            <input type="number" class="input-frecuencia" placeholder="Frecuencia" min="1">
            <button onclick="agregarFilaDato()" class="btn-add">+</button>
        </div>
    `;

    const inputLote = document.getElementById('input-lote');
    if (inputLote) {
        inputLote.value = '';
    }
}

// Ocultar todos los pasos
function ocultarTodosPasos() {
    for (let i = 1; i <= 6; i++) {
        document.getElementById('paso' + i).style.display = 'none';
    }
    document.getElementById('paso1').style.display = 'block';
}

// ========== PASO 1: NÚMERO DE DATOS ==========
function procesarPaso1() {
    const n = parseInt(document.getElementById('input-n').value);
    
    if (!n || n <= 0) {
        alert('❌ Por favor ingresa un número válido de datos (mayor que 0)');
        return;
    }
    
    datosEjercicio.n = n;
    ocultarTodosPasos();
    document.getElementById('paso2').style.display = 'block';
    
    // Scroll suave al siguiente paso
    document.getElementById('paso2').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ========== PASO 2: ALCANCE ==========
function actualizarC() {
    datosEjercicio.c = parseFloat(document.getElementById('tipo-datos').value);
}

function agregarFilaDato() {
    const inputDatos = document.querySelector('.input-datos');
    const nuevaFila = document.createElement('div');
    nuevaFila.className = 'fila-dato';
    nuevaFila.innerHTML = `
        <input type="number" class="input-valor" placeholder="Valor" step="any">
        <input type="number" class="input-frecuencia" placeholder="Frecuencia" min="1">
        <button onclick="eliminarFilaDato(this)" class="btn-remove">-</button>
    `;
    inputDatos.appendChild(nuevaFila);
}

function eliminarFilaDato(btn) {
    btn.parentElement.remove();
}

function cargarDesdeLote() {
    const inputLote = document.getElementById('input-lote');
    if (!inputLote) return;

    const texto = inputLote.value.trim();
    if (!texto) {
        alert('❌ Ingresa al menos una línea con formato: valor - frecuencia');
        return;
    }

    const lineas = texto.split('\n');
    const acumulado = new Map();
    const errores = [];

    lineas.forEach((linea, idx) => {
        const limpia = linea.trim();
        if (!limpia) return;

        const conFlecha = limpia.match(/^(-?\d+(?:[\.,]\d+)?)\s*(?:->|=>|:|-)\s*(\d+)$/);
        const conEspacio = limpia.match(/^(-?\d+(?:[\.,]\d+)?)\s+(\d+)$/);
        const partes = conFlecha || conEspacio;

        if (!partes) {
            errores.push(idx + 1);
            return;
        }

        const valor = parseFloat(partes[1].replace(',', '.'));
        const frecuencia = parseInt(partes[2], 10);

        if (isNaN(valor) || isNaN(frecuencia) || frecuencia <= 0) {
            errores.push(idx + 1);
            return;
        }

        const clave = valor.toString();
        acumulado.set(clave, (acumulado.get(clave) || 0) + frecuencia);
    });

    if (errores.length > 0) {
        alert(`❌ Hay líneas con formato inválido: ${errores.join(', ')}. Usa "valor - frecuencia".`);
        return;
    }

    if (acumulado.size === 0) {
        alert('❌ No se detectaron pares válidos.');
        return;
    }

    const pares = Array.from(acumulado.entries())
        .map(([valor, frecuencia]) => ({ valor: parseFloat(valor), frecuencia }))
        .sort((a, b) => a.valor - b.valor);

    const inputDatos = document.querySelector('.input-datos');
    inputDatos.innerHTML = '';

    pares.forEach((par, idx) => {
        const fila = document.createElement('div');
        fila.className = 'fila-dato';
        fila.innerHTML = `
            <input type="number" class="input-valor" placeholder="Valor" step="any" value="${par.valor}">
            <input type="number" class="input-frecuencia" placeholder="Frecuencia" min="1" value="${par.frecuencia}">
            ${idx === 0 ? '<button onclick="agregarFilaDato()" class="btn-add">+</button>' : '<button onclick="eliminarFilaDato(this)" class="btn-remove">-</button>'}
        `;
        inputDatos.appendChild(fila);
    });

    const total = pares.reduce((suma, item) => suma + item.frecuencia, 0);
    alert(`✅ Carga rápida completada: ${pares.length} valores únicos, total de frecuencias = ${total}.`);
}

function procesarPaso2() {
    const filas = document.querySelectorAll('.fila-dato');
    const datos = [];
    let totalDatos = 0;
    
    filas.forEach(fila => {
        const valor = parseFloat(fila.querySelector('.input-valor').value);
        const frecuencia = parseInt(fila.querySelector('.input-frecuencia').value);
        
        if (!isNaN(valor) && frecuencia > 0) {
            datos.push({ valor, frecuencia });
            totalDatos += frecuencia;
        }
    });
    
    if (datos.length === 0) {
        alert('❌ Por favor ingresa al menos un valor con su frecuencia');
        return;
    }
    
    if (totalDatos !== datosEjercicio.n) {
        alert(`❌ La suma de frecuencias (${totalDatos}) no coincide con n = ${datosEjercicio.n}`);
        return;
    }
    
    // Ordenar datos
    datos.sort((a, b) => a.valor - b.valor);
    datosEjercicio.datos = datos;
    
    // Calcular d menor y d mayor
    datosEjercicio.dMenor = datos[0].valor;
    datosEjercicio.dMayor = datos[datos.length - 1].valor;
    
    // Expandir los datos para cálculos posteriores
    datosEjercicio.datosExpandidos = [];
    datos.forEach(item => {
        for (let i = 0; i < item.frecuencia; i++) {
            datosEjercicio.datosExpandidos.push(item.valor);
        }
    });
    
    // Mostrar resumen
    let resumenHTML = '<h4>📊 Resumen de datos ingresados:</h4>';
    datos.forEach(item => {
        resumenHTML += `<div class="dato-item">
            <span>Valor: ${item.valor}</span>
            <span>Frecuencia: ${item.frecuencia}</span>
        </div>`;
    });
    document.getElementById('resumen-datos').innerHTML = resumenHTML;
    
    // Mostrar resultado del alcance
    const resultadoHTML = `
        <div class="alert alert-info">
            <strong>📏 Datos ordenados:</strong><br>
            ${datos.map(d => `${d.valor} (${d.frecuencia}×)`).join(', ')}
        </div>
        <div class="formula">
            <strong>Paso 2: Alcance (a)</strong><br>
            a = (d mínimo, D máximo)<br>
            d mínimo = ${datosEjercicio.dMenor}<br>
            D máximo = ${datosEjercicio.dMayor}
        </div>
        <div class="resultado-calculo">
            <strong>a = D - d</strong><br>
            <strong>${datosEjercicio.dMayor} - ${datosEjercicio.dMenor} = ${datosEjercicio.dMayor - datosEjercicio.dMenor}</strong>
        </div>
    `;
    document.getElementById('resultado-alcance').innerHTML = resultadoHTML;
    
    ocultarTodosPasos();
    document.getElementById('paso3').style.display = 'block';
    procesarPaso3Auto();
    document.getElementById('paso3').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ========== PASO 3: LONGITUD DE ALCANCE ==========
function procesarPaso3Auto() {
    const c = datosEjercicio.c;
    const D = datosEjercicio.dMayor;
    const d = datosEjercicio.dMenor;
    const LA = D - d + c;
    
    datosEjercicio.LA = LA;
    
    const tipoC = {
        '1': 'c = 1 (Datos enteros positivos)',
        '0.1': 'c = 0.1 (Datos con 1 decimal)',
        '0.01': 'c = 0.01 (Datos con 2 decimales)',
        '0.001': 'c = 0.001 (Datos con 3 decimales)'
    };
    
    const contenidoHTML = `
        <div class="alert alert-info">
            <strong>📏 Paso 3: Longitud de Alcance (la)</strong>
        </div>
        <div class="formula">
            <p><strong>Fórmula:</strong></p>
            <p>la = D - d + c</p>
            <p><strong>Donde:</strong></p>
            <p>D máximo = ${D}</p>
            <p>d mínimo = ${d}</p>
            <p>${tipoC[c.toString()]}</p>
        </div>
        <div class="resultado-calculo">
            <strong>Cálculo:</strong><br>
            la = ${D} - ${d} + ${c}<br>
            la = <strong>${LA}</strong>
        </div>
        <div class="alert alert-success">
            ✅ Longitud de alcance calculada: <strong>${LA}</strong><br>
            <small>La corrección de límites se aplicará en el Paso 5</small>
        </div>
    `;
    
    document.getElementById('contenido-paso3').innerHTML = contenidoHTML;
}

function procesarPaso3() {
    ocultarTodosPasos();
    document.getElementById('paso4').style.display = 'block';
    procesarPaso4Auto();
    document.getElementById('paso4').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ========== PASO 4: NÚMERO DE INTERVALOS (Varía según técnica) ==========
function procesarPaso4Auto() {
    let contenidoHTML = '';
    let K = 0;
    
    switch(tecnicaActual) {
        case 'sturges':
            K = Math.ceil(1 + 3.3 * Math.log10(datosEjercicio.n));
            contenidoHTML = `
                <div class="alert alert-info">
                    <strong>🔢 Regla de Sturges:</strong><br>
                    K = 1 + 3.3 × log₁₀(n)
                </div>
                <div class="formula">
                    <p><strong>Sustituyendo valores:</strong></p>
                    <p>K = 1 + 3.3 × log₁₀(${datosEjercicio.n})</p>
                    <p>K = 1 + 3.3 × ${Math.log10(datosEjercicio.n).toFixed(4)}</p>
                    <p>K = ${(1 + 3.3 * Math.log10(datosEjercicio.n)).toFixed(4)}</p>
                </div>
                <div class="resultado-calculo">
                    <strong>K = ${K}</strong> (redondeado al entero superior)
                </div>
                <div class="alert alert-success">
                    ✅ Utilizaremos <strong>${K} intervalos/clases</strong>
                </div>
            `;
            break;
            
        case 'arbitraria':
            K = 6;
            contenidoHTML = `
                <div class="alert alert-info">
                    <strong>🔢 Técnica de Distribución Arbitraria:</strong><br>
                    El número de intervalos se define manualmente según el ejercicio.
                </div>
                <div class="formula">
                    <p><strong>Ingresa el valor de K:</strong></p>
                    <input type="number" id="input-k-manual" min="1" value="${K}" onchange="actualizarKManual('input-k-manual')" style="max-width: 180px; padding: 8px; margin-top: 6px;">
                </div>
                <div class="resultado-calculo">
                    <strong>K actual = ${K}</strong>
                </div>
                <div class="alert alert-success">
                    ✅ Utilizaremos <strong>${K} intervalos/clases</strong>
                </div>
            `;
            break;
            
        case 'inspeccion':
            K = Math.max(1, Math.round(Math.sqrt(datosEjercicio.n)));
            
            contenidoHTML = `
                <div class="alert alert-info">
                    <strong>🔢 Técnica de Inspección Simple:</strong><br>
                    Se usa un valor sugerido por observación (editable).
                </div>
                <div class="formula">
                    <p><strong>Sugerencia inicial:</strong> K ≈ √n</p>
                    <p>√${datosEjercicio.n} = ${Math.sqrt(datosEjercicio.n).toFixed(4)}</p>
                    <p><strong>Puedes ajustar K manualmente:</strong></p>
                    <input type="number" id="input-k-inspeccion" min="1" value="${K}" onchange="actualizarKManual('input-k-inspeccion')" style="max-width: 180px; padding: 8px; margin-top: 6px;">
                </div>
                <div class="resultado-calculo">
                    <strong>K actual = ${K}</strong>
                </div>
                <div class="alert alert-success">
                    ✅ Utilizaremos <strong>${K} intervalos/clases</strong>
                </div>
            `;
            break;
            
        case 'maximo-entero':
            K = Math.ceil(10 * Math.log10(datosEjercicio.n));
            
            contenidoHTML = `
                <div class="alert alert-info">
                    <strong>🔢 Técnica del Máximo Entero:</strong><br>
                    K = ⌈10 × log₁₀(n)⌉
                </div>
                <div class="formula">
                    <p><strong>Sustituyendo valores:</strong></p>
                    <p>K = ⌈10 × log₁₀(${datosEjercicio.n})⌉</p>
                    <p>K = ⌈10 × ${Math.log10(datosEjercicio.n).toFixed(4)}⌉</p>
                    <p>K = ⌈${(10 * Math.log10(datosEjercicio.n)).toFixed(4)}⌉</p>
                </div>
                <div class="resultado-calculo">
                    <strong>K = ${K}</strong> (entero superior)
                </div>
                <div class="alert alert-success">
                    ✅ Utilizaremos <strong>${K} intervalos/clases</strong>
                </div>
            `;
            break;
    }
    
    datosEjercicio.K = K;
    document.getElementById('contenido-paso4').innerHTML = contenidoHTML;
}

function actualizarKManual(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const valor = parseInt(input.value, 10);
    if (!isNaN(valor) && valor > 0) {
        datosEjercicio.K = valor;
        const resultado = document.querySelector('#contenido-paso4 .resultado-calculo strong');
        if (resultado) {
            resultado.textContent = `K actual = ${valor}`;
        }
        const exito = document.querySelector('#contenido-paso4 .alert-success');
        if (exito) {
            exito.innerHTML = `✅ Utilizaremos <strong>${valor} intervalos/clases</strong>`;
        }
    }
}

function procesarPaso4() {
    if (!datosEjercicio.K || datosEjercicio.K <= 0) {
        alert('❌ Define un valor válido para K antes de continuar.');
        return;
    }
    ocultarTodosPasos();
    document.getElementById('paso5').style.display = 'block';
    procesarPaso5Auto();
    document.getElementById('paso5').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ========== PASO 5: TAMAÑO DE CLASES ==========
function procesarPaso5Auto() {
    const LA = datosEjercicio.LA;
    const K = datosEjercicio.K;
    const c = datosEjercicio.c;
    const d = datosEjercicio.dMenor;
    const D = datosEjercicio.dMayor;
    
    // PASO 5A: CALCULAR AMPLITUD SIN REDONDEAR
    const t_sin_redondear = LA / K;
    
    // PASO 5B: REDONDEAR t AL SIGUIENTE MÚLTIPLO DE c
    const t_redondeado = Math.ceil(t_sin_redondear / c) * c;
    
    // PASO 5C: CALCULAR SOBREESPACIO
    const sobreespacio = (K * t_redondeado) - LA;
    
    // PASO 5D: AJUSTAR LÍMITES SI HAY SOBREESPACIO
    let li_ajustado = d;
    let ls_ajustada = D;
    let hay_ajuste = sobreespacio > 1e-10;
    
    if (hay_ajuste) {
        // Distribuir sobreespacio: mitad baja redondeada hacia abajo
        const parte_baja = Math.floor((sobreespacio / 2) / c) * c;
        const parte_alta = sobreespacio - parte_baja;
        
        li_ajustado = d - parte_baja;
        ls_ajustada = D + parte_alta;
    }
    
    // Guardar valores en objeto global
    datosEjercicio.t = t_redondeado;
    datosEjercicio.sobreespacio = sobreespacio;
    datosEjercicio.liAjustado = li_ajustado;
    datosEjercicio.lsAjustada = ls_ajustada;
    
    // Determinar número de decimales según c
    let decimales = 0;
    if (datosEjercicio.c === 0.1) decimales = 1;
    else if (datosEjercicio.c === 0.01) decimales = 2;
    else if (datosEjercicio.c === 0.001) decimales = 3;
    
    let contenidoHTML = `
        <div class="alert alert-info">
            <strong>📊 Paso 5: Tamaño de Clases (t)</strong><br>
            t = la / K, luego redondeo, verificación y distribución de sobreespacio (si hay)
        </div>
        <div class="resultado-calculo">
            <strong>Cálculo preliminar:</strong><br>
            t = la ÷ K = ${LA} ÷ ${K}<br>
            t = ${t_sin_redondear.toFixed(6)}
        </div>
        <div class="resultado-calculo" style="background: #fff3cd;">
            <strong>Redondeo al siguiente múltiplo de c = ${c}:</strong><br>
            t redondeado = <strong>${t_redondeado}</strong>
        </div>
        <div class="resultado-calculo">
            <strong>Verificación:</strong><br>
            K × t = ${K} × ${t_redondeado} = ${(K * t_redondeado).toFixed(decimales)}<br>
            Sobreespacio = ${(K * t_redondeado).toFixed(decimales)} - ${LA} = <strong>${sobreespacio.toFixed(decimales)}</strong>
        </div>
    `;
    
    if (hay_ajuste) {
        const parte_baja = Math.floor((sobreespacio / 2) / c) * c;
        const parte_alta = sobreespacio - parte_baja;
        
        contenidoHTML += `
        <div class="alert alert-warning">
            <strong>⚠️ Distribución de Sobreespacio:</strong><br>
            Parte baja: -${parte_baja.toFixed(decimales)}<br>
            Parte alta: +${parte_alta.toFixed(decimales)}<br>
            <br>
            <strong>Nuevos Límites:</strong><br>
            li* = ${d} - ${parte_baja.toFixed(decimales)} = <strong>${li_ajustado.toFixed(decimales)}</strong><br>
            ls* = ${D} + ${parte_alta.toFixed(decimales)} = <strong>${ls_ajustada.toFixed(decimales)}</strong><br>
            <br>
            <strong>Nuevo Rango:</strong> [${li_ajustado.toFixed(decimales)}, ${ls_ajustada.toFixed(decimales)})
        </div>
        `;
    }
    
    contenidoHTML += `
        <div class="alert alert-success">
            <strong>✅ Cada intervalo tendrá un tamaño de <strong>${t_redondeado}</strong><br>
            Rango de trabajo: [${li_ajustado.toFixed(decimales)}, ${ls_ajustada.toFixed(decimales)})
        </div>
    `;
    
    document.getElementById('contenido-paso5').innerHTML = contenidoHTML;
}

function procesarPaso5() {
    ocultarTodosPasos();
    document.getElementById('paso6').style.display = 'block';
    generarTabla();
    document.getElementById('paso6').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ========== PASO 6: TABLA DE FRECUENCIAS ==========
function generarTabla() {
    const intervalos = [];
    // Usar los límites ajustados del paso 5
    let li = datosEjercicio.liAjustado;
    
    // Generar intervalos a partir de los límites ajustados
    for (let i = 0; i < datosEjercicio.K; i++) {
        const ls = li + datosEjercicio.t;
        intervalos.push({
            num: i + 1,
            li: parseFloat(li.toFixed(6)),
            ls: parseFloat(ls.toFixed(6)),
            fi: 0
        });
        li = ls;
    }
    
    // Contar frecuencias usando datos expandidos
    datosEjercicio.datosExpandidos.forEach(valor => {
        for (let i = 0; i < intervalos.length; i++) {
            const intervalo = intervalos[i];
            if (i === intervalos.length - 1) {
                // Último intervalo incluye el extremo superior
                if (valor >= intervalo.li && valor <= intervalo.ls) {
                    intervalo.fi++;
                    break;
                }
            } else {
                // Otros intervalos: [li, ls)
                if (valor >= intervalo.li && valor < intervalo.ls) {
                    intervalo.fi++;
                    break;
                }
            }
        }
    });
    
    // Calcular frecuencias relativas y acumuladas
    let Fi = 0;
    intervalos.forEach(intervalo => {
        // Frecuencia acumulada
        Fi += intervalo.fi;
        intervalo.Fi = Fi;
        
        // Frecuencias relativas
        intervalo.hi = parseFloat((intervalo.fi / datosEjercicio.n).toFixed(6));
        intervalo.Hi = parseFloat((intervalo.Fi / datosEjercicio.n).toFixed(6));
        
        // Porcentajes
        intervalo.pi = parseFloat((intervalo.hi * 100).toFixed(2));
        intervalo.Pi = parseFloat((intervalo.Hi * 100).toFixed(2));
    });
    
    datosEjercicio.intervalos = intervalos;
    
    // Generar HTML de la tabla SIMPLIFICADA
    let tablaHTML = `
        <div class="alert alert-info">
            <strong>📋 Tabla de Frecuencias - Intervalos Generados</strong><br>
            <small>
                <strong>fi:</strong> Frecuencia absoluta &nbsp;|&nbsp;
                <strong>hi:</strong> Frecuencia relativa &nbsp;|&nbsp;
                <strong>pi:</strong> Porcentaje<br>
                <strong>Fi:</strong> Frecuencia acumulada &nbsp;|&nbsp;
                <strong>Hi:</strong> Frecuencia relativa acumulada &nbsp;|&nbsp;
                <strong>Pi:</strong> Porcentaje acumulado
            </small>
        </div>
        <div class="tabla-responsive">
            <table>
                <thead>
                    <tr>
                        <th>Intervalo</th>
                        <th>fi</th>
                        <th>hi</th>
                        <th>pi (%)</th>
                        <th>Fi</th>
                        <th>Hi</th>
                        <th>Pi (%)</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    intervalos.forEach(intervalo => {
        tablaHTML += `
            <tr>
                <td class="intervalo">[${intervalo.li}, ${intervalo.ls}${intervalo.num === intervalos.length ? ']' : ')'}</td>
                <td>${intervalo.fi}</td>
                <td>${intervalo.hi.toFixed(4)}</td>
                <td>${intervalo.pi}</td>
                <td>${intervalo.Fi}</td>
                <td>${intervalo.Hi.toFixed(4)}</td>
                <td>${intervalo.Pi}</td>
            </tr>
        `;
    });
    
    // Fila de totales
    const sumaFi = intervalos.reduce((sum, i) => sum + i.fi, 0);
    const sumaHi = intervalos.reduce((sum, i) => sum + i.hi, 0);
    const sumaPi = intervalos.reduce((sum, i) => sum + i.pi, 0);
    
    tablaHTML += `
            <tr style="background: #e3f2fd;">
                <td><strong>TOTALES</strong></td>
                <td><strong>${sumaFi}</strong></td>
                <td><strong>${sumaHi.toFixed(4)}</strong></td>
                <td><strong>${sumaPi.toFixed(2)}</strong></td>
                <td colspan="3"></td>
            </tr>
        </tbody>
    </table>
        </div>
    `;
    
    document.getElementById('contenido-paso6').innerHTML = tablaHTML;
    corregirTabla();
}

// ========== CORRECCIÓN DE LA TABLA ==========
function corregirTabla() {
    let correccionHTML = '<div class="alert alert-warning"><strong>🔍 Verificación de la Tabla:</strong></div>';
    
    const intervalos = datosEjercicio.intervalos;
    const sumaFi = intervalos.reduce((sum, i) => sum + i.fi, 0);
    const sumaHi = intervalos.reduce((sum, i) => sum + i.hi, 0);
    const sumaPi = intervalos.reduce((sum, i) => sum + i.pi, 0);
    const ultimaFi = intervalos[intervalos.length - 1].Fi;
    const ultimaHi = intervalos[intervalos.length - 1].Hi;
    const ultimaPi = intervalos[intervalos.length - 1].Pi;
    
    // Verificación 1: Suma de fi
    if (sumaFi === datosEjercicio.n) {
        correccionHTML += `
            <div class="correccion-item check-ok">
                ✅ Suma de fi = ${sumaFi} = n (${datosEjercicio.n}) ✓
            </div>
        `;
    } else {
        correccionHTML += `
            <div class="correccion-item check-error">
                ❌ Suma de fi = ${sumaFi} ≠ n (${datosEjercicio.n}) - ERROR
            </div>
        `;
    }
    
    // Verificación 2: Suma de hi
    if (Math.abs(sumaHi - 1.0) < 0.0001) {
        correccionHTML += `
            <div class="correccion-item check-ok">
                ✅ Suma de hi = ${sumaHi.toFixed(4)} ≈ 1.0 ✓
            </div>
        `;
    } else {
        correccionHTML += `
            <div class="correccion-item check-warning">
                ⚠️ Suma de hi = ${sumaHi.toFixed(4)} (esperado: 1.0) - Pequeña diferencia por redondeo
            </div>
        `;
    }
    
    // Verificación 3: Suma de pi
    if (Math.abs(sumaPi - 100) < 0.1) {
        correccionHTML += `
            <div class="correccion-item check-ok">
                ✅ Suma de pi = ${sumaPi.toFixed(2)}% ≈ 100% ✓
            </div>
        `;
    } else {
        correccionHTML += `
            <div class="correccion-item check-warning">
                ⚠️ Suma de pi = ${sumaPi.toFixed(2)}% (esperado: 100%) - Pequeña diferencia por redondeo
            </div>
        `;
    }
    
    // Verificación 4: Última Fi
    if (ultimaFi === datosEjercicio.n) {
        correccionHTML += `
            <div class="correccion-item check-ok">
                ✅ Última Fi = ${ultimaFi} = n (${datosEjercicio.n}) ✓
            </div>
        `;
    } else {
        correccionHTML += `
            <div class="correccion-item check-error">
                ❌ Última Fi = ${ultimaFi} ≠ n (${datosEjercicio.n}) - ERROR
            </div>
        `;
    }
    
    // Verificación 5: Última Hi
    if (Math.abs(ultimaHi - 1.0) < 0.0001) {
        correccionHTML += `
            <div class="correccion-item check-ok">
                ✅ Última Hi = ${ultimaHi.toFixed(4)} ≈ 1.0 ✓
            </div>
        `;
    } else {
        correccionHTML += `
            <div class="correccion-item check-warning">
                ⚠️ Última Hi = ${ultimaHi.toFixed(4)} (esperado: 1.0) - Pequeña diferencia por redondeo
            </div>
        `;
    }
    
    // Verificación 6: Última Pi
    if (Math.abs(ultimaPi - 100) < 0.1) {
        correccionHTML += `
            <div class="correccion-item check-ok">
                ✅ Última Pi = ${ultimaPi.toFixed(2)}% ≈ 100% ✓
            </div>
        `;
    } else {
        correccionHTML += `
            <div class="correccion-item check-warning">
                ⚠️ Última Pi = ${ultimaPi.toFixed(2)}% (esperado: 100%) - Pequeña diferencia por redondeo
            </div>
        `;
    }
    
    // Verificación 7: Cobertura de datos
    let datosEnTabla = [];
    intervalos.forEach((intervalo, index) => {
        const esUltimo = index === intervalos.length - 1;
        datosEjercicio.datosExpandidos.forEach(valor => {
            if (esUltimo) {
                if (valor >= intervalo.li && valor <= intervalo.ls) {
                    datosEnTabla.push(valor);
                }
            } else {
                if (valor >= intervalo.li && valor < intervalo.ls) {
                    datosEnTabla.push(valor);
                }
            }
        });
    });
    
    if (datosEnTabla.length === datosEjercicio.n) {
        correccionHTML += `
            <div class="correccion-item check-ok">
                ✅ Todos los ${datosEjercicio.n} datos están cubiertos por los intervalos ✓
            </div>
        `;
    } else {
        correccionHTML += `
            <div class="correccion-item check-error">
                ❌ Solo ${datosEnTabla.length} de ${datosEjercicio.n} datos están cubiertos - ERROR
            </div>
        `;
    }
    
    // Resumen final
    correccionHTML += `
        <div class="alert alert-success" style="margin-top: 20px;">
            <strong>✨ ¡Tabla de Frecuencias Generada Exitosamente!</strong><br>
            La tabla ha sido construida siguiendo la <strong>${getTecnicaNombre()}</strong>
        </div>
    `;
    
    document.getElementById('correccion-tabla').innerHTML = correccionHTML;
}

function getTecnicaNombre() {
    const nombres = {
        'sturges': 'Regla de Sturges',
        'arbitraria': 'Técnica de Distribución Arbitraria',
        'inspeccion': 'Técnica de Inspección Simple',
        'maximo-entero': 'Técnica del Máximo Entero'
    };
    return nombres[tecnicaActual];
}

// Reiniciar ejercicio
function reiniciarEjercicio() {
    resetearDatos();
    ocultarTodosPasos();
    document.getElementById('paso1').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Inicializar al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Aplicación de Técnicas de Tablas de Frecuencia cargada correctamente');
});
