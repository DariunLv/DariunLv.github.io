/* ========================================
   DATA-GENERATOR.JS - Generador de Datos Experimentales
   ======================================== */

// Generar Datos del Experimento
function generateExperimentData(designType, model) {
    console.log('Generando datos para:', designType, 'Modelo:', model.number);

    let data;

    if (designType === 'bifactorial') {
        data = generateBifactorialData(model);
    } else if (designType === 'trifactorial') {
        data = generateTrifactorialData(model);
    }

    return data;
}

// Generar Datos Bifactoriales
function generateBifactorialData(model) {
    // Definir factores para quinua en Puno
    const factorA = {
        name: 'Variedad de Quinua',
        icon: 'fas fa-seedling',
        description: 'Diferentes variedades cultivadas en el altiplano',
        levels: ['Blanca Juli', 'Pasankalla', 'Kancolla']
    };

    const factorB = {
        name: 'Tipo de Fertilización',
        icon: 'fas fa-flask',
        description: 'Método de fertilización aplicado',
        levels: ['Orgánica', 'Química']
    };

    const factors = [factorA, factorB];

    // Configuración según el modelo
    let replications;
    let isBalanced = true;
    let hasSubsampling = false;
    let subsamples = null;

    switch (model.number) {
        case 1: // Balanceado sin submuestreo
            replications = 10;
            isBalanced = true;
            hasSubsampling = false;
            break;
        case 2: // No balanceado sin submuestreo
            replications = [11, 14, 9]; // Diferentes por nivel del factor A
            isBalanced = false;
            hasSubsampling = false;
            break;
        case 3: // Balanceado con submuestreo balanceado
            replications = 8;
            isBalanced = true;
            hasSubsampling = true;
            subsamples = 2; // 2 submuestras por unidad experimental
            break;
        case 4: // Balanceado con submuestreo no balanceado
            replications = 7;
            isBalanced = true;
            hasSubsampling = true;
            subsamples = [2, 3]; // Submuestras variables
            break;
        case 5: // No balanceado con submuestreo balanceado
            replications = [3, 2]; // Variable por factor A
            isBalanced = false;
            hasSubsampling = true;
            subsamples = 6; // 6 submuestras por unidad
            break;
        case 6: // No balanceado con submuestreo no balanceado
            replications = [3, 2]; // Variable por factor A
            isBalanced = false;
            hasSubsampling = true;
            subsamples = [7, 8, 6, 10]; // Completamente variable
            break;
    }

    // Generar datos
    const data = [];
    let obsCount = 0;
    let treatmentCount = 0;

    // Medias base para cada tratamiento (kg/ha)
    const baseMeans = [
        [2800, 2650], // Blanca Juli: Orgánica, Química
        [2450, 2300], // Pasankalla: Orgánica, Química
        [2600, 2500]  // Kancolla: Orgánica, Química
    ];

    for (let i = 0; i < factorA.levels.length; i++) {
        for (let j = 0; j < factorB.levels.length; j++) {
            treatmentCount++;

            const baseMean = baseMeans[i][j];
            const stdDev = baseMean * 0.08; // 8% de variabilidad

            // Determinar número de réplicas para este tratamiento
            let reps;
            if (isBalanced) {
                reps = replications;
            } else {
                reps = Array.isArray(replications) ? replications[i] : replications;
            }

            // Generar réplicas
            for (let k = 0; k < reps; k++) {
                if (!hasSubsampling) {
                    // Sin submuestreo
                    const yield_value = generateNormalRandom(baseMean, stdDev);

                    data.push({
                        obs: ++obsCount,
                        factorA: factorA.levels[i],
                        factorACode: `A${i + 1}`,
                        factorB: factorB.levels[j],
                        factorBCode: `B${j + 1}`,
                        treatment: `T${treatmentCount}`,
                        replication: k + 1,
                        yield: Math.round(yield_value * 10) / 10
                    });
                } else {
                    // Con submuestreo
                    let numSubsamples;
                    if (Array.isArray(subsamples)) {
                        // Submuestreo no balanceado
                        const subsampleIndex = Math.floor(Math.random() * subsamples.length);
                        numSubsamples = subsamples[subsampleIndex];
                    } else {
                        numSubsamples = subsamples;
                    }

                    // Generar submuestras
                    for (let m = 0; m < numSubsamples; m++) {
                        const yield_value = generateNormalRandom(baseMean, stdDev);

                        data.push({
                            obs: ++obsCount,
                            factorA: factorA.levels[i],
                            factorACode: `A${i + 1}`,
                            factorB: factorB.levels[j],
                            factorBCode: `B${j + 1}`,
                            treatment: `T${treatmentCount}`,
                            replication: k + 1,
                            subsample: m + 1,
                            yield: Math.round(yield_value * 10) / 10
                        });
                    }
                }
            }
        }
    }

    // Preparar tratamientos únicos
    const treatments = [];
    for (let i = 0; i < factorA.levels.length; i++) {
        for (let j = 0; j < factorB.levels.length; j++) {
            treatments.push({
                id: `T${i * factorB.levels.length + j + 1}`,
                factorA: factorA.levels[i],
                factorB: factorB.levels[j],
                combination: `${factorA.levels[i]} × ${factorB.levels[j]}`
            });
        }
    }

    return {
        designType: 'bifactorial',
        model: model.number,
        modelName: model.data.name,
        factors: factors,
        treatments: treatments,
        data: data,
        totalObservations: data.length,
        replications: isBalanced ? replications : 'Variable',
        isBalanced: isBalanced,
        hasSubsampling: hasSubsampling,
        subsamples: subsamples
    };
}

// Generar Datos Trifactoriales
function generateTrifactorialData(model) {
    // Definir factores para quinua en Puno
    const factorA = {
        name: 'Variedad de Quinua',
        icon: 'fas fa-seedling',
        description: 'Diferentes variedades cultivadas',
        levels: ['Blanca Juli', 'Pasankalla', 'Kancolla']
    };

    const factorB = {
        name: 'Tipo de Fertilización',
        icon: 'fas fa-flask',
        description: 'Método de fertilización',
        levels: ['Orgánica', 'Química']
    };

    const factorC = {
        name: 'Densidad de Siembra',
        icon: 'fas fa-grip-horizontal',
        description: 'Plantas por metro cuadrado',
        levels: ['Baja (80 pl/m²)', 'Alta (120 pl/m²)']
    };

    const factors = [factorA, factorB, factorC];

    // Configuración según el modelo
    let replications;
    let isBalanced = true;
    let hasSubsampling = false;
    let subsamples = null;

    switch (model.number) {
        case 1: // Balanceado sin submuestreo
            replications = 6;
            isBalanced = true;
            hasSubsampling = false;
            break;
        case 2: // No balanceado sin submuestreo
            replications = [7, 5, 6]; // Variable por factor A
            isBalanced = false;
            hasSubsampling = false;
            break;
        case 3: // Balanceado con submuestreo balanceado
            replications = 5;
            isBalanced = true;
            hasSubsampling = true;
            subsamples = 2;
            break;
        case 4: // Balanceado con submuestreo no balanceado
            replications = 4;
            isBalanced = true;
            hasSubsampling = true;
            subsamples = [2, 3];
            break;
        case 5: // No balanceado con submuestreo balanceado
            replications = [3, 2, 3];
            isBalanced = false;
            hasSubsampling = true;
            subsamples = 3;
            break;
        case 6: // No balanceado con submuestreo no balanceado
            replications = [2, 3, 2];
            isBalanced = false;
            hasSubsampling = true;
            subsamples = [2, 3, 2, 4];
            break;
    }

    // Generar datos
    const data = [];
    let obsCount = 0;
    let treatmentCount = 0;

    // Medias base para cada combinación (kg/ha)
    const baseMeans = {
        // Blanca Juli
        'A1-B1-C1': 2750, 'A1-B1-C2': 2900,
        'A1-B2-C1': 2600, 'A1-B2-C2': 2800,
        // Pasankalla
        'A2-B1-C1': 2400, 'A2-B1-C2': 2550,
        'A2-B2-C1': 2250, 'A2-B2-C2': 2450,
        // Kancolla
        'A3-B1-C1': 2550, 'A3-B1-C2': 2700,
        'A3-B2-C1': 2450, 'A3-B2-C2': 2600
    };

    for (let i = 0; i < factorA.levels.length; i++) {
        for (let j = 0; j < factorB.levels.length; j++) {
            for (let k = 0; k < factorC.levels.length; k++) {
                treatmentCount++;

                const meanKey = `A${i + 1}-B${j + 1}-C${k + 1}`;
                const baseMean = baseMeans[meanKey];
                const stdDev = baseMean * 0.08;

                // Determinar réplicas
                let reps;
                if (isBalanced) {
                    reps = replications;
                } else {
                    reps = Array.isArray(replications) ? replications[i] : replications;
                }

                // Generar réplicas
                for (let r = 0; r < reps; r++) {
                    if (!hasSubsampling) {
                        const yield_value = generateNormalRandom(baseMean, stdDev);

                        data.push({
                            obs: ++obsCount,
                            factorA: factorA.levels[i],
                            factorACode: `A${i + 1}`,
                            factorB: factorB.levels[j],
                            factorBCode: `B${j + 1}`,
                            factorC: factorC.levels[k],
                            factorCCode: `C${k + 1}`,
                            treatment: `T${treatmentCount}`,
                            replication: r + 1,
                            yield: Math.round(yield_value * 10) / 10
                        });
                    } else {
                        let numSubsamples;
                        if (Array.isArray(subsamples)) {
                            const subsampleIndex = Math.floor(Math.random() * subsamples.length);
                            numSubsamples = subsamples[subsampleIndex];
                        } else {
                            numSubsamples = subsamples;
                        }

                        for (let m = 0; m < numSubsamples; m++) {
                            const yield_value = generateNormalRandom(baseMean, stdDev);

                            data.push({
                                obs: ++obsCount,
                                factorA: factorA.levels[i],
                                factorACode: `A${i + 1}`,
                                factorB: factorB.levels[j],
                                factorBCode: `B${j + 1}`,
                                factorC: factorC.levels[k],
                                factorCCode: `C${k + 1}`,
                                treatment: `T${treatmentCount}`,
                                replication: r + 1,
                                subsample: m + 1,
                                yield: Math.round(yield_value * 10) / 10
                            });
                        }
                    }
                }
            }
        }
    }

    // Preparar tratamientos únicos
    const treatments = [];
    let tCount = 0;
    for (let i = 0; i < factorA.levels.length; i++) {
        for (let j = 0; j < factorB.levels.length; j++) {
            for (let k = 0; k < factorC.levels.length; k++) {
                treatments.push({
                    id: `T${++tCount}`,
                    factorA: factorA.levels[i],
                    factorB: factorB.levels[j],
                    factorC: factorC.levels[k],
                    combination: `${factorA.levels[i]} × ${factorB.levels[j]} × ${factorC.levels[k]}`
                });
            }
        }
    }

    return {
        designType: 'trifactorial',
        model: model.number,
        modelName: model.data.name,
        factors: factors,
        treatments: treatments,
        data: data,
        totalObservations: data.length,
        replications: isBalanced ? replications : 'Variable',
        isBalanced: isBalanced,
        hasSubsampling: hasSubsampling,
        subsamples: subsamples
    };
}

// Generar número aleatorio con distribución normal (Box-Muller)
function generateNormalRandom(mean, stdDev) {
    let u1 = Math.random();
    let u2 = Math.random();

    let z0 = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);

    return z0 * stdDev + mean;
}

// Mostrar Tabla de Datos
function displayDataTable() {
    const tableHeader = document.getElementById('dataTableHeader');
    const tableBody = document.getElementById('dataTableBody');

    // Limpiar tabla
    tableHeader.innerHTML = '';
    tableBody.innerHTML = '';

    // Crear encabezados
    const headers = ['#', 'Tratamiento'];

    if (experimentData.designType === 'bifactorial') {
        headers.push('Factor A', 'Factor B');
    } else {
        headers.push('Factor A', 'Factor B', 'Factor C');
    }

    headers.push('Réplica');

    if (experimentData.hasSubsampling) {
        headers.push('Submuestra');
    }

    headers.push('Rendimiento (kg/ha)');

    headers.forEach(header => {
        const th = document.createElement('th');
        th.textContent = header;
        tableHeader.appendChild(th);
    });

    // Crear filas de datos
    experimentData.data.forEach(row => {
        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td>${row.obs}</td>
            <td><span class="badge bg-primary">${row.treatment}</span></td>
            <td>${row.factorA} <small class="text-muted">(${row.factorACode})</small></td>
            <td>${row.factorB} <small class="text-muted">(${row.factorBCode})</small></td>
            ${experimentData.designType === 'trifactorial' ?
                `<td>${row.factorC} <small class="text-muted">(${row.factorCCode})</small></td>` : ''}
            <td>${row.replication}</td>
            ${experimentData.hasSubsampling ? `<td>${row.subsample}</td>` : ''}
            <td><strong>${row.yield}</strong></td>
        `;

        tableBody.appendChild(tr);
    });
}

// Mostrar Estadísticas Descriptivas
function displayStatistics() {
    const statsGrid = document.getElementById('statsGrid');
    statsGrid.innerHTML = '';

    // Calcular estadísticas generales
    const yields = experimentData.data.map(d => d.yield);
    const generalStats = calculateDescriptiveStats(yields);

    // Card de estadísticas generales
    statsGrid.innerHTML += createStatCard(
        'Estadísticas Generales',
        'fas fa-chart-pie',
        generalStats,
        'primary'
    );

    // Estadísticas por factor A
    const factorALevels = [...new Set(experimentData.data.map(d => d.factorA))];
    factorALevels.forEach((level, idx) => {
        const levelData = experimentData.data.filter(d => d.factorA === level);
        const levelYields = levelData.map(d => d.yield);
        const levelStats = calculateDescriptiveStats(levelYields);

        statsGrid.innerHTML += createStatCard(
            `${experimentData.factors[0].name}: ${level}`,
            'fas fa-seedling',
            levelStats,
            'success'
        );
    });

    // Estadísticas por factor B
    const factorBLevels = [...new Set(experimentData.data.map(d => d.factorB))];
    factorBLevels.forEach((level, idx) => {
        const levelData = experimentData.data.filter(d => d.factorB === level);
        const levelYields = levelData.map(d => d.yield);
        const levelStats = calculateDescriptiveStats(levelYields);

        statsGrid.innerHTML += createStatCard(
            `${experimentData.factors[1].name}: ${level}`,
            'fas fa-flask',
            levelStats,
            'info'
        );
    });

    // Si es trifactorial, estadísticas por factor C
    if (experimentData.designType === 'trifactorial') {
        const factorCLevels = [...new Set(experimentData.data.map(d => d.factorC))];
        factorCLevels.forEach((level, idx) => {
            const levelData = experimentData.data.filter(d => d.factorC === level);
            const levelYields = levelData.map(d => d.yield);
            const levelStats = calculateDescriptiveStats(levelYields);

            statsGrid.innerHTML += createStatCard(
                `${experimentData.factors[2].name}: ${level}`,
                'fas fa-grip-horizontal',
                levelStats,
                'warning'
            );
        });
    }
}

// Crear Card de Estadísticas
function createStatCard(title, icon, stats, color) {
    return `
        <div class="stat-card animate-fadeInUp">
            <div class="stat-header bg-gradient-${color}">
                <h5 class="mb-0 text-white">
                    <i class="${icon} me-2"></i>${title}
                </h5>
            </div>
            <div class="stat-body">
                <div class="stat-row">
                    <span class="stat-label"><i class="fas fa-calculator me-2"></i>N (Tamaño)</span>
                    <span class="stat-value">${stats.n}</span>
                </div>
                <div class="stat-row highlight">
                    <span class="stat-label"><i class="fas fa-chart-line me-2"></i>Media</span>
                    <span class="stat-value">${stats.mean.toFixed(2)} kg/ha</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label"><i class="fas fa-arrows-alt-v me-2"></i>Mediana</span>
                    <span class="stat-value">${stats.median.toFixed(2)}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label"><i class="fas fa-square-root-alt me-2"></i>Desv. Estándar</span>
                    <span class="stat-value">${stats.stdDev.toFixed(2)}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label"><i class="fas fa-percent me-2"></i>CV (%)</span>
                    <span class="stat-value">${stats.cv.toFixed(2)}%</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label"><i class="fas fa-arrow-down me-2"></i>Mínimo</span>
                    <span class="stat-value">${stats.min.toFixed(2)}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label"><i class="fas fa-arrow-up me-2"></i>Máximo</span>
                    <span class="stat-value">${stats.max.toFixed(2)}</span>
                </div>
            </div>
        </div>
    `;
}

// Exportar a CSV
function exportToCSV() {
    if (!experimentData) {
        alert('No hay datos para exportar');
        return;
    }

    let csv = '';

    // Encabezados
    const headers = ['Observación', 'Tratamiento', 'Factor A', 'Factor B'];
    if (experimentData.designType === 'trifactorial') {
        headers.push('Factor C');
    }
    headers.push('Réplica');
    if (experimentData.hasSubsampling) {
        headers.push('Submuestra');
    }
    headers.push('Rendimiento (kg/ha)');

    csv += headers.join(',') + '\n';

    // Datos
    experimentData.data.forEach(row => {
        const rowData = [
            row.obs,
            row.treatment,
            row.factorA,
            row.factorB
        ];

        if (experimentData.designType === 'trifactorial') {
            rowData.push(row.factorC);
        }

        rowData.push(row.replication);

        if (experimentData.hasSubsampling) {
            rowData.push(row.subsample);
        }

        rowData.push(row.yield);

        csv += rowData.join(',') + '\n';
    });

    // Descargar
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `datos_quinua_puno_modelo${experimentData.model}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
}

// Exportar a Excel (simulado)
function exportToExcel() {
    if (!experimentData) {
        alert('No hay datos para exportar');
        return;
    }

    alert('Exportación a Excel en desarrollo. Por ahora puedes usar la exportación CSV que es compatible con Excel.');
    exportToCSV();
}

console.log('data-generator.js cargado correctamente');