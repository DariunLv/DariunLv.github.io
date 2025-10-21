/* ========================================
   STATISTICS.JS - Funciones Estadísticas
   ======================================== */

// Calcular Estadísticas Descriptivas
function calculateDescriptiveStats(data) {
    if (!data || data.length === 0) {
        return null;
    }

    // Ordenar datos
    const sortedData = [...data].sort((a, b) => a - b);
    const n = sortedData.length;

    // Media
    const mean = sortedData.reduce((sum, val) => sum + val, 0) / n;

    // Mediana
    let median;
    if (n % 2 === 0) {
        median = (sortedData[n / 2 - 1] + sortedData[n / 2]) / 2;
    } else {
        median = sortedData[Math.floor(n / 2)];
    }

    // Varianza y Desviación Estándar
    const variance = sortedData.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / (n - 1);
    const stdDev = Math.sqrt(variance);

    // Coeficiente de Variación
    const cv = (stdDev / mean) * 100;

    // Mínimo y Máximo
    const min = sortedData[0];
    const max = sortedData[n - 1];

    // Rango
    const range = max - min;

    // Cuartiles
    const q1 = sortedData[Math.floor(n * 0.25)];
    const q3 = sortedData[Math.floor(n * 0.75)];
    const iqr = q3 - q1;

    return {
        n: n,
        mean: mean,
        median: median,
        variance: variance,
        stdDev: stdDev,
        cv: cv,
        min: min,
        max: max,
        range: range,
        q1: q1,
        q3: q3,
        iqr: iqr
    };
}

// Calcular Media de un Grupo
function calculateMean(values) {
    if (values.length === 0) return 0;
    return values.reduce((sum, val) => sum + val, 0) / values.length;
}

// Calcular Suma de Cuadrados Total (SCT)
function calculateSCT(data) {
    const allYields = data.map(d => d.yield);
    const grandMean = calculateMean(allYields);

    return allYields.reduce((sum, y) => sum + Math.pow(y - grandMean, 2), 0);
}

// Calcular Suma de Cuadrados de Tratamientos
function calculateSCTreatments(data, treatments) {
    const grandMean = calculateMean(data.map(d => d.yield));
    let sc = 0;

    treatments.forEach(treatment => {
        const treatmentData = data.filter(d => d.treatment === treatment.id);
        const treatmentMean = calculateMean(treatmentData.map(d => d.yield));
        const n = treatmentData.length;

        sc += n * Math.pow(treatmentMean - grandMean, 2);
    });

    return sc;
}

// Calcular Suma de Cuadrados del Error
function calculateSCError(data, treatments) {
    let sc = 0;

    treatments.forEach(treatment => {
        const treatmentData = data.filter(d => d.treatment === treatment.id);
        const treatmentMean = calculateMean(treatmentData.map(d => d.yield));

        treatmentData.forEach(obs => {
            sc += Math.pow(obs.yield - treatmentMean, 2);
        });
    });

    return sc;
}

// Calcular Suma de Cuadrados para Factor Individual
function calculateSCFactor(data, factorName) {
    const grandMean = calculateMean(data.map(d => d.yield));
    let sc = 0;

    // Obtener niveles únicos del factor
    const levels = [...new Set(data.map(d => d[factorName]))];

    levels.forEach(level => {
        const levelData = data.filter(d => d[factorName] === level);
        const levelMean = calculateMean(levelData.map(d => d.yield));
        const n = levelData.length;

        sc += n * Math.pow(levelMean - grandMean, 2);
    });

    return sc;
}

// Calcular Suma de Cuadrados de Interacción Bifactorial
function calculateSCInteractionBifactorial(data, scA, scB, scTreatments) {
    // SC(AB) = SC(Tratamientos) - SC(A) - SC(B)
    return scTreatments - scA - scB;
}

// Calcular Suma de Cuadrados de Interacciones Trifactoriales
function calculateSCInteractionsTrifactorial(data) {
    const grandMean = calculateMean(data.map(d => d.yield));

    // SC para cada factor
    const scA = calculateSCFactor(data, 'factorA');
    const scB = calculateSCFactor(data, 'factorB');
    const scC = calculateSCFactor(data, 'factorC');

    // SC de interacción AB
    let scAB = 0;
    const levelsA = [...new Set(data.map(d => d.factorA))];
    const levelsB = [...new Set(data.map(d => d.factorB))];

    levelsA.forEach(levelA => {
        levelsB.forEach(levelB => {
            const abData = data.filter(d => d.factorA === levelA && d.factorB === levelB);
            if (abData.length > 0) {
                const abMean = calculateMean(abData.map(d => d.yield));
                const aMean = calculateMean(data.filter(d => d.factorA === levelA).map(d => d.yield));
                const bMean = calculateMean(data.filter(d => d.factorB === levelB).map(d => d.yield));
                const n = abData.length;

                scAB += n * Math.pow(abMean - aMean - bMean + grandMean, 2);
            }
        });
    });

    // SC de interacción AC
    let scAC = 0;
    const levelsC = [...new Set(data.map(d => d.factorC))];

    levelsA.forEach(levelA => {
        levelsC.forEach(levelC => {
            const acData = data.filter(d => d.factorA === levelA && d.factorC === levelC);
            if (acData.length > 0) {
                const acMean = calculateMean(acData.map(d => d.yield));
                const aMean = calculateMean(data.filter(d => d.factorA === levelA).map(d => d.yield));
                const cMean = calculateMean(data.filter(d => d.factorC === levelC).map(d => d.yield));
                const n = acData.length;

                scAC += n * Math.pow(acMean - aMean - cMean + grandMean, 2);
            }
        });
    });

    // SC de interacción BC
    let scBC = 0;

    levelsB.forEach(levelB => {
        levelsC.forEach(levelC => {
            const bcData = data.filter(d => d.factorB === levelB && d.factorC === levelC);
            if (bcData.length > 0) {
                const bcMean = calculateMean(bcData.map(d => d.yield));
                const bMean = calculateMean(data.filter(d => d.factorB === levelB).map(d => d.yield));
                const cMean = calculateMean(data.filter(d => d.factorC === levelC).map(d => d.yield));
                const n = bcData.length;

                scBC += n * Math.pow(bcMean - bMean - cMean + grandMean, 2);
            }
        });
    });

    // SC de interacción ABC
    let scABC = 0;

    levelsA.forEach(levelA => {
        levelsB.forEach(levelB => {
            levelsC.forEach(levelC => {
                const abcData = data.filter(d =>
                    d.factorA === levelA && d.factorB === levelB && d.factorC === levelC
                );

                if (abcData.length > 0) {
                    const abcMean = calculateMean(abcData.map(d => d.yield));
                    const abData = data.filter(d => d.factorA === levelA && d.factorB === levelB);
                    const acData = data.filter(d => d.factorA === levelA && d.factorC === levelC);
                    const bcData = data.filter(d => d.factorB === levelB && d.factorC === levelC);
                    const aData = data.filter(d => d.factorA === levelA);
                    const bData = data.filter(d => d.factorB === levelB);
                    const cData = data.filter(d => d.factorC === levelC);

                    const abMean = calculateMean(abData.map(d => d.yield));
                    const acMean = calculateMean(acData.map(d => d.yield));
                    const bcMean = calculateMean(bcData.map(d => d.yield));
                    const aMean = calculateMean(aData.map(d => d.yield));
                    const bMean = calculateMean(bData.map(d => d.yield));
                    const cMean = calculateMean(cData.map(d => d.yield));

                    const n = abcData.length;

                    const expected = abMean + acMean + bcMean - aMean - bMean - cMean + grandMean;
                    scABC += n * Math.pow(abcMean - expected, 2);
                }
            });
        });
    });

    return {
        scA: scA,
        scB: scB,
        scC: scC,
        scAB: scAB,
        scAC: scAC,
        scBC: scBC,
        scABC: scABC
    };
}

// Calcular Grados de Libertad
function calculateDegreesOfFreedom(experimentData) {
    const n = experimentData.totalObservations;
    const t = experimentData.treatments.length;

    const glTotal = n - 1;
    const glTreatments = t - 1;
    const glError = n - t;

    // Grados de libertad para factores
    const levelsA = experimentData.factors[0].levels.length;
    const levelsB = experimentData.factors[1].levels.length;

    const glA = levelsA - 1;
    const glB = levelsB - 1;

    let result = {
        glTotal: glTotal,
        glTreatments: glTreatments,
        glError: glError,
        glA: glA,
        glB: glB
    };

    if (experimentData.designType === 'bifactorial') {
        result.glAB = glA * glB;
    } else if (experimentData.designType === 'trifactorial') {
        const levelsC = experimentData.factors[2].levels.length;
        const glC = levelsC - 1;

        result.glC = glC;
        result.glAB = glA * glB;
        result.glAC = glA * glC;
        result.glBC = glB * glC;
        result.glABC = glA * glB * glC;
    }

    return result;
}

// Calcular Estadístico F
function calculateFStatistic(cm1, cm2) {
    if (cm2 === 0) return Infinity;
    return cm1 / cm2;
}

// Calcular Valor P usando jStat
function calculatePValue(fValue, df1, df2) {
    try {
        // jStat.centralF.cdf retorna P(F <= f)
        // Queremos P(F > f) = 1 - P(F <= f)
        const pValue = 1 - jStat.centralF.cdf(fValue, df1, df2);
        return pValue;
    } catch (error) {
        console.error('Error calculando valor p:', error);
        return 0;
    }
}

// Calcular Valor Crítico F
function calculateFCritical(alpha, df1, df2) {
    try {
        // jStat.centralF.inv retorna el valor F tal que P(F <= f) = 1 - alpha
        const fCritical = jStat.centralF.inv(1 - alpha, df1, df2);
        return fCritical;
    } catch (error) {
        console.error('Error calculando F crítico:', error);
        return 0;
    }
}

// Calcular R cuadrado
function calculateRSquared(scTreatments, scTotal) {
    if (scTotal === 0) return 0;
    return scTreatments / scTotal;
}

// Calcular R cuadrado ajustado
function calculateAdjustedRSquared(rSquared, n, p) {
    // p = número de parámetros (tratamientos - 1)
    if (n - p - 1 <= 0) return 0;
    return 1 - ((1 - rSquared) * (n - 1) / (n - p - 1));
}

console.log('statistics.js cargado correctamente');