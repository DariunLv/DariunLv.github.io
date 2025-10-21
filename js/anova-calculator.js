/* ========================================
   ANOVA-CALCULATOR.JS - Cálculos ANOVA
   ======================================== */

// Realizar ANOVA Completo
function performANOVA(experimentData, designType, model) {
    console.log('Iniciando cálculos ANOVA...');

    if (designType === 'bifactorial') {
        return performBifactorialANOVA(experimentData, model);
    } else if (designType === 'trifactorial') {
        return performTrifactorialANOVA(experimentData, model);
    }
}

// ANOVA Bifactorial
function performBifactorialANOVA(experimentData, model) {
    const data = experimentData.data;
    const treatments = experimentData.treatments;

    // Calcular Media General
    const grandMean = calculateMean(data.map(d => d.yield));

    // Calcular Sumas de Cuadrados
    const scTotal = calculateSCT(data);
    const scA = calculateSCFactor(data, 'factorA');
    const scB = calculateSCFactor(data, 'factorB');
    const scTreatments = calculateSCTreatments(data, treatments);
    const scAB = calculateSCInteractionBifactorial(data, scA, scB, scTreatments);
    const scError = calculateSCError(data, treatments);

    // Calcular Grados de Libertad
    const df = calculateDegreesOfFreedom(experimentData);

    // Calcular Cuadrados Medios
    const cmA = scA / df.glA;
    const cmB = scB / df.glB;
    const cmAB = scAB / df.glAB;
    const cmError = scError / df.glError;

    // Calcular Estadísticos F
    const fA = calculateFStatistic(cmA, cmError);
    const fB = calculateFStatistic(cmB, cmError);
    const fAB = calculateFStatistic(cmAB, cmError);

    // Calcular Valores P
    const pA = calculatePValue(fA, df.glA, df.glError);
    const pB = calculatePValue(fB, df.glB, df.glError);
    const pAB = calculatePValue(fAB, df.glAB, df.glError);

    // Calcular Valores Críticos F
    const fCritA = calculateFCritical(selectedAlpha, df.glA, df.glError);
    const fCritB = calculateFCritical(selectedAlpha, df.glB, df.glError);
    const fCritAB = calculateFCritical(selectedAlpha, df.glAB, df.glError);

    // Calcular R²
    const rSquared = calculateRSquared(scTreatments, scTotal);
    const adjRSquared = calculateAdjustedRSquared(rSquared, experimentData.totalObservations, df.glTreatments);

    // Calcular CV
    const cv = (Math.sqrt(cmError) / grandMean) * 100;

    // Determinar significancia
    const isSignificantA = fA > fCritA;
    const isSignificantB = fB > fCritB;
    const isSignificantAB = fAB > fCritAB;

    // Calcular medias por factor
    const meansA = calculateFactorMeans(data, 'factorA', experimentData.factors[0].levels);
    const meansB = calculateFactorMeans(data, 'factorB', experimentData.factors[1].levels);
    const meansTreatments = calculateTreatmentMeans(data, treatments);

    return {
        grandMean: grandMean,
        sumOfSquares: {
            total: scTotal,
            factorA: scA,
            factorB: scB,
            interaction: scAB,
            treatments: scTreatments,
            error: scError
        },
        degreesOfFreedom: df,
        meanSquares: {
            factorA: cmA,
            factorB: cmB,
            interaction: cmAB,
            error: cmError
        },
        fStatistics: {
            factorA: fA,
            factorB: fB,
            interaction: fAB
        },
        fCritical: {
            factorA: fCritA,
            factorB: fCritB,
            interaction: fCritAB
        },
        pValues: {
            factorA: pA,
            factorB: pB,
            interaction: pAB
        },
        significance: {
            factorA: isSignificantA,
            factorB: isSignificantB,
            interaction: isSignificantAB
        },
        rSquared: rSquared,
        adjRSquared: adjRSquared,
        cv: cv,
        means: {
            factorA: meansA,
            factorB: meansB,
            treatments: meansTreatments
        },
        alpha: selectedAlpha
    };
}

// ANOVA Trifactorial
function performTrifactorialANOVA(experimentData, model) {
    const data = experimentData.data;
    const treatments = experimentData.treatments;

    // Calcular Media General
    const grandMean = calculateMean(data.map(d => d.yield));

    // Calcular Sumas de Cuadrados
    const scTotal = calculateSCT(data);
    const scInteractions = calculateSCInteractionsTrifactorial(data);
    const scTreatments = scInteractions.scA + scInteractions.scB + scInteractions.scC +
        scInteractions.scAB + scInteractions.scAC + scInteractions.scBC +
        scInteractions.scABC;
    const scError = scTotal - scTreatments;

    // Calcular Grados de Libertad
    const df = calculateDegreesOfFreedom(experimentData);

    // Calcular Cuadrados Medios
    const cmA = scInteractions.scA / df.glA;
    const cmB = scInteractions.scB / df.glB;
    const cmC = scInteractions.scC / df.glC;
    const cmAB = scInteractions.scAB / df.glAB;
    const cmAC = scInteractions.scAC / df.glAC;
    const cmBC = scInteractions.scBC / df.glBC;
    const cmABC = scInteractions.scABC / df.glABC;
    const cmError = scError / df.glError;

    // Calcular Estadísticos F
    const fA = calculateFStatistic(cmA, cmError);
    const fB = calculateFStatistic(cmB, cmError);
    const fC = calculateFStatistic(cmC, cmError);
    const fAB = calculateFStatistic(cmAB, cmError);
    const fAC = calculateFStatistic(cmAC, cmError);
    const fBC = calculateFStatistic(cmBC, cmError);
    const fABC = calculateFStatistic(cmABC, cmError);

    // Calcular Valores P
    const pA = calculatePValue(fA, df.glA, df.glError);
    const pB = calculatePValue(fB, df.glB, df.glError);
    const pC = calculatePValue(fC, df.glC, df.glError);
    const pAB = calculatePValue(fAB, df.glAB, df.glError);
    const pAC = calculatePValue(fAC, df.glAC, df.glError);
    const pBC = calculatePValue(fBC, df.glBC, df.glError);
    const pABC = calculatePValue(fABC, df.glABC, df.glError);

    // Calcular Valores Críticos F
    const fCritA = calculateFCritical(selectedAlpha, df.glA, df.glError);
    const fCritB = calculateFCritical(selectedAlpha, df.glB, df.glError);
    const fCritC = calculateFCritical(selectedAlpha, df.glC, df.glError);
    const fCritAB = calculateFCritical(selectedAlpha, df.glAB, df.glError);
    const fCritAC = calculateFCritical(selectedAlpha, df.glAC, df.glError);
    const fCritBC = calculateFCritical(selectedAlpha, df.glBC, df.glError);
    const fCritABC = calculateFCritical(selectedAlpha, df.glABC, df.glError);

    // Calcular R²
    const rSquared = calculateRSquared(scTreatments, scTotal);
    const adjRSquared = calculateAdjustedRSquared(rSquared, experimentData.totalObservations, df.glTreatments);

    // Calcular CV
    const cv = (Math.sqrt(cmError) / grandMean) * 100;

    // Determinar significancia
    const isSignificantA = fA > fCritA;
    const isSignificantB = fB > fCritB;
    const isSignificantC = fC > fCritC;
    const isSignificantAB = fAB > fCritAB;
    const isSignificantAC = fAC > fCritAC;
    const isSignificantBC = fBC > fCritBC;
    const isSignificantABC = fABC > fCritABC;

    // Calcular medias por factor
    const meansA = calculateFactorMeans(data, 'factorA', experimentData.factors[0].levels);
    const meansB = calculateFactorMeans(data, 'factorB', experimentData.factors[1].levels);
    const meansC = calculateFactorMeans(data, 'factorC', experimentData.factors[2].levels);
    const meansTreatments = calculateTreatmentMeans(data, treatments);

    return {
        grandMean: grandMean,
        sumOfSquares: {
            total: scTotal,
            factorA: scInteractions.scA,
            factorB: scInteractions.scB,
            factorC: scInteractions.scC,
            interactionAB: scInteractions.scAB,
            interactionAC: scInteractions.scAC,
            interactionBC: scInteractions.scBC,
            interactionABC: scInteractions.scABC,
            treatments: scTreatments,
            error: scError
        },
        degreesOfFreedom: df,
        meanSquares: {
            factorA: cmA,
            factorB: cmB,
            factorC: cmC,
            interactionAB: cmAB,
            interactionAC: cmAC,
            interactionBC: cmBC,
            interactionABC: cmABC,
            error: cmError
        },
        fStatistics: {
            factorA: fA,
            factorB: fB,
            factorC: fC,
            interactionAB: fAB,
            interactionAC: fAC,
            interactionBC: fBC,
            interactionABC: fABC
        },
        fCritical: {
            factorA: fCritA,
            factorB: fCritB,
            factorC: fCritC,
            interactionAB: fCritAB,
            interactionAC: fCritAC,
            interactionBC: fCritBC,
            interactionABC: fCritABC
        },
        pValues: {
            factorA: pA,
            factorB: pB,
            factorC: pC,
            interactionAB: pAB,
            interactionAC: pAC,
            interactionBC: pBC,
            interactionABC: pABC
        },
        significance: {
            factorA: isSignificantA,
            factorB: isSignificantB,
            factorC: isSignificantC,
            interactionAB: isSignificantAB,
            interactionAC: isSignificantAC,
            interactionBC: isSignificantBC,
            interactionABC: isSignificantABC
        },
        rSquared: rSquared,
        adjRSquared: adjRSquared,
        cv: cv,
        means: {
            factorA: meansA,
            factorB: meansB,
            factorC: meansC,
            treatments: meansTreatments
        },
        alpha: selectedAlpha
    };
}

// Calcular Medias por Factor
function calculateFactorMeans(data, factorName, levels) {
    const means = [];

    levels.forEach(level => {
        const levelData = data.filter(d => d[factorName] === level);
        const mean = calculateMean(levelData.map(d => d.yield));

        means.push({
            level: level,
            mean: mean,
            n: levelData.length
        });
    });

    return means;
}

// Calcular Medias por Tratamiento
function calculateTreatmentMeans(data, treatments) {
    const means = [];

    treatments.forEach(treatment => {
        const treatmentData = data.filter(d => d.treatment === treatment.id);
        const mean = calculateMean(treatmentData.map(d => d.yield));

        means.push({
            treatment: treatment.id,
            combination: treatment.combination,
            mean: mean,
            n: treatmentData.length
        });
    });

    return means;
}

// Mostrar Cálculos Paso a Paso
function displayCalculationsStepByStep(results) {
    const container = document.getElementById('calculationsContent');

    let html = '<div class="calculations-content">';

    // Paso 1: Media General
    html += `
        <div class="calculation-step animate-fadeInUp">
            <h4 class="step-title">
                <i class="fas fa-calculator text-primary me-2"></i>
                Paso 1: Cálculo de la Media General
            </h4>
            <p>La media general (ȳ..) es el promedio de todas las observaciones del experimento.</p>
            <div class="step-formula">
                <strong>Fórmula:</strong><br>
                ȳ.. = Σy<sub>ijk</sub> / N
            </div>
            <div class="step-result">
                <strong>Media General:</strong> ȳ.. = ${results.grandMean.toFixed(2)} kg/ha
            </div>
            <p class="mt-3"><small class="text-muted">
                <i class="fas fa-info-circle me-1"></i>
                Esta es la media de rendimiento de quinua considerando todos los tratamientos y réplicas.
            </small></p>
        </div>
    `;

    // Paso 2: Suma de Cuadrados Total
    html += `
        <div class="calculation-step animate-fadeInUp" style="animation-delay: 0.1s">
            <h4 class="step-title">
                <i class="fas fa-calculator text-primary me-2"></i>
                Paso 2: Suma de Cuadrados Total (SCT)
            </h4>
            <p>Mide la variabilidad total de los datos respecto a la media general.</p>
            <div class="step-formula">
                <strong>Fórmula:</strong><br>
                SCT = Σ(y<sub>ijk</sub> - ȳ..)<sup>2</sup>
            </div>
            <div class="step-result">
                <strong>SCT =</strong> ${results.sumOfSquares.total.toFixed(2)}
            </div>
            <p class="mt-3"><small class="text-muted">
                <i class="fas fa-info-circle me-1"></i>
                Representa la variación total en el rendimiento de quinua.
            </small></p>
        </div>
    `;

    // Paso 3: Sumas de Cuadrados de Factores
    html += `
        <div class="calculation-step animate-fadeInUp" style="animation-delay: 0.2s">
            <h4 class="step-title">
                <i class="fas fa-calculator text-primary me-2"></i>
                Paso 3: Sumas de Cuadrados de los Factores
            </h4>
            <p>Mide la variabilidad explicada por cada factor principal.</p>
    `;

    // Factor A
    html += `
        <div class="mb-3">
            <h6 class="text-primary">Factor A (${experimentData.factors[0].name}):</h6>
            <div class="step-formula">
                <strong>Fórmula:</strong> SC(A) = Σn<sub>i</sub>(ȳ<sub>i..</sub> - ȳ..)<sup>2</sup>
            </div>
            <div class="step-result">
                <strong>SC(A) =</strong> ${results.sumOfSquares.factorA.toFixed(2)}
            </div>
            <p class="mt-2"><small class="text-muted">Medias por nivel:</small></p>
            <ul class="list-unstyled">
                ${results.means.factorA.map(m => `
                    <li><strong>${m.level}:</strong> ${m.mean.toFixed(2)} kg/ha (n=${m.n})</li>
                `).join('')}
            </ul>
        </div>
    `;

    // Factor B
    html += `
        <div class="mb-3">
            <h6 class="text-primary">Factor B (${experimentData.factors[1].name}):</h6>
            <div class="step-formula">
                <strong>Fórmula:</strong> SC(B) = Σn<sub>j</sub>(ȳ<sub>.j.</sub> - ȳ..)<sup>2</sup>
            </div>
            <div class="step-result">
                <strong>SC(B) =</strong> ${results.sumOfSquares.factorB.toFixed(2)}
            </div>
            <p class="mt-2"><small class="text-muted">Medias por nivel:</small></p>
            <ul class="list-unstyled">
                ${results.means.factorB.map(m => `
                    <li><strong>${m.level}:</strong> ${m.mean.toFixed(2)} kg/ha (n=${m.n})</li>
                `).join('')}
            </ul>
        </div>
    `;

    // Factor C (si es trifactorial)
    if (experimentData.designType === 'trifactorial') {
        html += `
            <div class="mb-3">
                <h6 class="text-primary">Factor C (${experimentData.factors[2].name}):</h6>
                <div class="step-formula">
                    <strong>Fórmula:</strong> SC(C) = Σn<sub>k</sub>(ȳ<sub>..k</sub> - ȳ..)<sup>2</sup>
                </div>
                <div class="step-result">
                    <strong>SC(C) =</strong> ${results.sumOfSquares.factorC.toFixed(2)}
                </div>
                <p class="mt-2"><small class="text-muted">Medias por nivel:</small></p>
                <ul class="list-unstyled">
                    ${results.means.factorC.map(m => `
                        <li><strong>${m.level}:</strong> ${m.mean.toFixed(2)} kg/ha (n=${m.n})</li>
                    `).join('')}
                </ul>
            </div>
        `;
    }

    html += `</div>`; // Cierre calculation-step

    // Paso 4: Interacciones
    html += `
        <div class="calculation-step animate-fadeInUp" style="animation-delay: 0.3s">
            <h4 class="step-title">
                <i class="fas fa-project-diagram text-primary me-2"></i>
                Paso 4: Suma de Cuadrados de Interacciones
            </h4>
            <p>Mide si el efecto de un factor depende del nivel de otro factor.</p>
    `;

    if (experimentData.designType === 'bifactorial') {
        html += `
            <div class="step-formula">
                <strong>Fórmula:</strong> SC(AB) = SC(Tratamientos) - SC(A) - SC(B)
            </div>
            <div class="step-result">
                <strong>SC(AB) =</strong> ${results.sumOfSquares.interaction.toFixed(2)}
            </div>
            <p class="mt-3"><small class="text-muted">
                ${results.significance.interaction ?
                '<i class="fas fa-check-circle text-success me-1"></i>Existe interacción significativa entre factores' :
                '<i class="fas fa-times-circle text-secondary me-1"></i>No hay interacción significativa entre factores'}
            </small></p>
        `;
    } else {
        html += `
            <div class="row">
                <div class="col-md-6">
                    <strong>SC(A×B) =</strong> ${results.sumOfSquares.interactionAB.toFixed(2)}
                    ${results.significance.interactionAB ? '<span class="badge bg-success ms-2">Significativo</span>' : '<span class="badge bg-secondary ms-2">No significativo</span>'}
                </div>
                <div class="col-md-6">
                    <strong>SC(A×C) =</strong> ${results.sumOfSquares.interactionAC.toFixed(2)}
                    ${results.significance.interactionAC ? '<span class="badge bg-success ms-2">Significativo</span>' : '<span class="badge bg-secondary ms-2">No significativo</span>'}
                </div>
                <div class="col-md-6 mt-2">
                    <strong>SC(B×C) =</strong> ${results.sumOfSquares.interactionBC.toFixed(2)}
                    ${results.significance.interactionBC ? '<span class="badge bg-success ms-2">Significativo</span>' : '<span class="badge bg-secondary ms-2">No significativo</span>'}
                </div>
                <div class="col-md-6 mt-2">
                    <strong>SC(A×B×C) =</strong> ${results.sumOfSquares.interactionABC.toFixed(2)}
                    ${results.significance.interactionABC ? '<span class="badge bg-success ms-2">Significativo</span>' : '<span class="badge bg-secondary ms-2">No significativo</span>'}
                </div>
            </div>
        `;
    }

    html += `</div>`; // Cierre calculation-step

    // Paso 5: Suma de Cuadrados del Error
    html += `
        <div class="calculation-step animate-fadeInUp" style="animation-delay: 0.4s">
            <h4 class="step-title">
                <i class="fas fa-exclamation-triangle text-primary me-2"></i>
                Paso 5: Suma de Cuadrados del Error (SCE)
            </h4>
            <p>Variabilidad no explicada por los factores (error experimental).</p>
            <div class="step-formula">
                <strong>Fórmula:</strong> SCE = Σ(y<sub>ijk</sub> - ȳ<sub>ij.</sub>)<sup>2</sup>
            </div>
            <div class="step-result">
                <strong>SCE =</strong> ${results.sumOfSquares.error.toFixed(2)}
            </div>
            <p class="mt-3"><small class="text-muted">
                <i class="fas fa-info-circle me-1"></i>
                Este es el error aleatorio no controlado en el experimento.
            </small></p>
        </div>
    `;

    // Paso 6: Cuadrados Medios
    html += `
        <div class="calculation-step animate-fadeInUp" style="animation-delay: 0.5s">
            <h4 class="step-title">
                <i class="fas fa-divide text-primary me-2"></i>
                Paso 6: Cuadrados Medios (CM)
            </h4>
            <p>Se calculan dividiendo cada SC entre sus respectivos grados de libertad.</p>
            <div class="step-formula">
                <strong>Fórmula:</strong> CM = SC / gl
            </div>
            <div class="table-responsive mt-3">
                <table class="table table-bordered">
                    <thead class="table-primary">
                        <tr>
                            <th>Fuente</th>
                            <th>SC</th>
                            <th>gl</th>
                            <th>CM</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Factor A</td>
                            <td>${results.sumOfSquares.factorA.toFixed(2)}</td>
                            <td>${results.degreesOfFreedom.glA}</td>
                            <td><strong>${results.meanSquares.factorA.toFixed(2)}</strong></td>
                        </tr>
                        <tr>
                            <td>Factor B</td>
                            <td>${results.sumOfSquares.factorB.toFixed(2)}</td>
                            <td>${results.degreesOfFreedom.glB}</td>
                            <td><strong>${results.meanSquares.factorB.toFixed(2)}</strong></td>
                        </tr>
                        ${experimentData.designType === 'trifactorial' ? `
                            <tr>
                                <td>Factor C</td>
                                <td>${results.sumOfSquares.factorC.toFixed(2)}</td>
                                <td>${results.degreesOfFreedom.glC}</td>
                                <td><strong>${results.meanSquares.factorC.toFixed(2)}</strong></td>
                            </tr>
                        ` : ''}
                        <tr>
                            <td>Error</td>
                            <td>${results.sumOfSquares.error.toFixed(2)}</td>
                            <td>${results.degreesOfFreedom.glError}</td>
                            <td><strong>${results.meanSquares.error.toFixed(2)}</strong></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;

    // Paso 7: Estadístico F
    html += `
        <div class="calculation-step animate-fadeInUp" style="animation-delay: 0.6s">
            <h4 class="step-title">
                <i class="fas fa-flask text-primary me-2"></i>
                Paso 7: Cálculo del Estadístico F
            </h4>
            <p>Se calcula para cada fuente de variación como el cociente entre su CM y el CM del Error.</p>
            <div class="step-formula">
                <strong>Fórmula:</strong> F = CM<sub>Tratamiento</sub> / CM<sub>Error</sub>
            </div>
            <div class="row mt-3">
                <div class="col-md-6">
                    <div class="anova-stat-box">
                        <h6>F calculado (Factor A)</h6>
                        <p class="display-6">${results.fStatistics.factorA.toFixed(4)}</p>
                        <small>F<sub>crítico (α=${results.alpha})</sub> = ${results.fCritical.factorA.toFixed(4)}</small>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="anova-stat-box">
                        <h6>F calculado (Factor B)</h6>
                        <p class="display-6">${results.fStatistics.factorB.toFixed(4)}</p>
                        <small>F<sub>crítico (α=${results.alpha})</sub> = ${results.fCritical.factorB.toFixed(4)}</small>
                    </div>
                </div>
            </div>
        </div>
    `;

    html += '</div>'; // Cierre calculations-content

    container.innerHTML = html;
    container.style.display = 'block';
}

// Mostrar Tabla ANOVA
function displayANOVATable(results) {
    const tableBody = document.getElementById('anovaTableBody');
    tableBody.innerHTML = '';

    // Función auxiliar para crear fila
    function createRow(source, sc, gl, cm, f, fCrit, p, decision) {
        return `
            <tr>
                <td><strong>${source}</strong></td>
                <td>${sc.toFixed(2)}</td>
                <td>${gl}</td>
                <td>${cm.toFixed(2)}</td>
                <td class="highlight">${f.toFixed(4)}</td>
                <td>${fCrit.toFixed(4)}</td>
                <td>${p.toFixed(6)}</td>
                <td>${decision}</td>
            </tr>
        `;
    }

    let html = '';

    // Factor A
    const decisionA = results.significance.factorA ?
        '<span class="badge bg-danger">Rechazar H₀</span>' :
        '<span class="badge bg-success">No rechazar H₀</span>';
    html += createRow(
        `${experimentData.factors[0].name} (A)`,
        results.sumOfSquares.factorA,
        results.degreesOfFreedom.glA,
        results.meanSquares.factorA,
        results.fStatistics.factorA,
        results.fCritical.factorA,
        results.pValues.factorA,
        decisionA
    );

    // Factor B
    const decisionB = results.significance.factorB ?
        '<span class="badge bg-danger">Rechazar H₀</span>' :
        '<span class="badge bg-success">No rechazar H₀</span>';
    html += createRow(
        `${experimentData.factors[1].name} (B)`,
        results.sumOfSquares.factorB,
        results.degreesOfFreedom.glB,
        results.meanSquares.factorB,
        results.fStatistics.factorB,
        results.fCritical.factorB,
        results.pValues.factorB,
        decisionB
    );

    // Factor C (si es trifactorial)
    if (experimentData.designType === 'trifactorial') {
        const decisionC = results.significance.factorC ?
            '<span class="badge bg-danger">Rechazar H₀</span>' :
            '<span class="badge bg-success">No rechazar H₀</span>';
        html += createRow(
            `${experimentData.factors[2].name} (C)`,
            results.sumOfSquares.factorC,
            results.degreesOfFreedom.glC,
            results.meanSquares.factorC,
            results.fStatistics.factorC,
            results.fCritical.factorC,
            results.pValues.factorC,
            decisionC
        );
    }

    // Interacciones
    if (experimentData.designType === 'bifactorial') {
        const decisionAB = results.significance.interaction ?
            '<span class="badge bg-danger">Rechazar H₀</span>' :
            '<span class="badge bg-success">No rechazar H₀</span>';
        html += createRow(
            'Interacción A×B',
            results.sumOfSquares.interaction,
            results.degreesOfFreedom.glAB,
            results.meanSquares.interaction,
            results.fStatistics.interaction,
            results.fCritical.interaction,
            results.pValues.interaction,
            decisionAB
        );
    } else {
        // Interacciones trifactoriales
        const decisionAB = results.significance.interactionAB ? '<span class="badge bg-danger">Rechazar H₀</span>' : '<span class="badge bg-success">No rechazar H₀</span>';
        const decisionAC = results.significance.interactionAC ? '<span class="badge bg-danger">Rechazar H₀</span>' : '<span class="badge bg-success">No rechazar H₀</span>';
        const decisionBC = results.significance.interactionBC ? '<span class="badge bg-danger">Rechazar H₀</span>' : '<span class="badge bg-success">No rechazar H₀</span>';
        const decisionABC = results.significance.interactionABC ? '<span class="badge bg-danger">Rechazar H₀</span>' : '<span class="badge bg-success">No rechazar H₀</span>';

        html += createRow('Interacción A×B', results.sumOfSquares.interactionAB, results.degreesOfFreedom.glAB, results.meanSquares.interactionAB, results.fStatistics.interactionAB, results.fCritical.interactionAB, results.pValues.interactionAB, decisionAB);
        html += createRow('Interacción A×C', results.sumOfSquares.interactionAC, results.degreesOfFreedom.glAC, results.meanSquares.interactionAC, results.fStatistics.interactionAC, results.fCritical.interactionAC, results.pValues.interactionAC, decisionAC);
        html += createRow('Interacción B×C', results.sumOfSquares.interactionBC, results.degreesOfFreedom.glBC, results.meanSquares.interactionBC, results.fStatistics.interactionBC, results.fCritical.interactionBC, results.pValues.interactionBC, decisionBC);
        html += createRow('Interacción A×B×C', results.sumOfSquares.interactionABC, results.degreesOfFreedom.glABC, results.meanSquares.interactionABC, results.fStatistics.interactionABC, results.fCritical.interactionABC, results.pValues.interactionABC, decisionABC);
    }

    // Error
    html += `
        <tr>
            <td><strong>Error</strong></td>
            <td>${results.sumOfSquares.error.toFixed(2)}</td>
            <td>${results.degreesOfFreedom.glError}</td>
            <td>${results.meanSquares.error.toFixed(2)}</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
        </tr>
    `;

    // Total
    html += `
        <tr class="table-primary">
            <td><strong>TOTAL</strong></td>
            <td><strong>${results.sumOfSquares.total.toFixed(2)}</strong></td>
            <td><strong>${results.degreesOfFreedom.glTotal}</strong></td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
        </tr>
    `;

    tableBody.innerHTML = html;

    // Mostrar sección
    document.getElementById('anovaTableSection').style.display = 'block';

    // Agregar métricas adicionales debajo de la tabla
    const metricsHTML = `
        <div class="row mt-4">
            <div class="col-md-3">
                <div class="anova-stat-box">
                    <h6>R² (Coef. Determinación)</h6>
                    <p class="display-6">${(results.rSquared * 100).toFixed(2)}%</p>
                    <small>Variabilidad explicada</small>
                </div>
            </div>
            <div class="col-md-3">
                <div class="anova-stat-box">
                    <h6>R² Ajustado</h6>
                    <p class="display-6">${(results.adjRSquared * 100).toFixed(2)}%</p>
                    <small>Ajustado por parámetros</small>
                </div>
            </div>
            <div class="col-md-3">
                <div class="anova-stat-box">
                    <h6>CV (Coef. Variación)</h6>
                    <p class="display-6">${results.cv.toFixed(2)}%</p>
                    <small>${results.cv < 10 ? 'Excelente' : results.cv < 20 ? 'Bueno' : results.cv < 30 ? 'Aceptable' : 'Alto'}</small>
                </div>
            </div>
            <div class="col-md-3">
                <div class="anova-stat-box">
                    <h6>Nivel de Significancia</h6>
                    <p class="display-6">α = ${results.alpha}</p>
                    <small>Confianza: ${((1 - results.alpha) * 100).toFixed(0)}%</small>
                </div>
            </div>
        </div>
    `;

    document.querySelector('.anova-table-wrapper').insertAdjacentHTML('afterend', metricsHTML);
}

// Mostrar Decisión
function displayDecision(results) {
    const decisionCard = document.getElementById('decisionCard');
    const decisionIcon = document.getElementById('decisionIcon');
    const decisionTitle = document.getElementById('decisionTitle');
    const decisionExplanation = document.getElementById('decisionExplanation');
    const decisionDetails = document.getElementById('decisionDetails');

    // Determinar si hay algún efecto significativo
    let hasSignificantEffect = false;
    let significantEffects = [];

    if (results.significance.factorA) {
        hasSignificantEffect = true;
        significantEffects.push(`Factor A (${experimentData.factors[0].name})`);
    }
    if (results.significance.factorB) {
        hasSignificantEffect = true;
        significantEffects.push(`Factor B (${experimentData.factors[1].name})`);
    }

    if (experimentData.designType === 'trifactorial') {
        if (results.significance.factorC) {
            hasSignificantEffect = true;
            significantEffects.push(`Factor C (${experimentData.factors[2].name})`);
        }
        if (results.significance.interactionAB) {
            hasSignificantEffect = true;
            significantEffects.push('Interacción A×B');
        }
        if (results.significance.interactionAC) {
            hasSignificantEffect = true;
            significantEffects.push('Interacción A×C');
        }
        if (results.significance.interactionBC) {
            hasSignificantEffect = true;
            significantEffects.push('Interacción B×C');
        }
        if (results.significance.interactionABC) {
            hasSignificantEffect = true;
            significantEffects.push('Interacción A×B×C');
        }
    } else {
        if (results.significance.interaction) {
            hasSignificantEffect = true;
            significantEffects.push('Interacción A×B');
        }
    }

    if (hasSignificantEffect) {
        // Rechazar H0
        decisionCard.classList.remove('accept');
        decisionCard.classList.add('reject');
        decisionIcon.innerHTML = '<i class="fas fa-times-circle"></i>';
        decisionTitle.textContent = 'Rechazar Hipótesis Nula (H₀)';
        decisionExplanation.innerHTML = `
            Con un nivel de significancia α = ${results.alpha}, existe evidencia estadística suficiente para 
            <strong>rechazar la hipótesis nula</strong>. Esto significa que <strong>al menos uno de los factores 
            estudiados tiene un efecto significativo sobre el rendimiento de quinua</strong> en la región de Puno.
        `;

        // Encontrar mejor tratamiento
        const bestTreatment = results.means.treatments.reduce((max, t) =>
            t.mean > max.mean ? t : max
        );

        decisionDetails.innerHTML = `
            <h5 class="text-danger mb-3"><i class="fas fa-exclamation-circle me-2"></i>Efectos Significativos Detectados</h5>
            <ul>
                ${significantEffects.map(effect => `
                    <li><i class="fas fa-check text-danger me-2"></i><strong>${effect}</strong></li>
                `).join('')}
            </ul>
            <hr>
            <h5 class="text-success mb-3"><i class="fas fa-trophy me-2"></i>Mejor Tratamiento</h5>
            <div class="alert alert-success">
                <h6><strong>${bestTreatment.treatment}:</strong> ${bestTreatment.combination}</h6>
                <p class="mb-0">
                    <strong>Rendimiento Promedio:</strong> ${bestTreatment.mean.toFixed(2)} kg/ha<br>
                    <small class="text-muted">Basado en ${bestTreatment.n} observaciones</small>
                </p>
            </div>
            <hr>
            <h5 class="mb-3"><i class="fas fa-info-circle text-primary me-2"></i>Interpretación Práctica</h5>
            <p>
                Los resultados indican que la selección adecuada de los factores estudiados puede 
                <strong>mejorar significativamente el rendimiento del cultivo de quinua</strong> en el altiplano puneño.
                Se recomienda implementar el tratamiento óptimo identificado para maximizar la producción.
            </p>
        `;
    } else {
        // No rechazar H0
        decisionCard.classList.remove('reject');
        decisionCard.classList.add('accept');
        decisionIcon.innerHTML = '<i class="fas fa-check-circle"></i>';
        decisionTitle.textContent = 'No Rechazar Hipótesis Nula (H₀)';
        decisionExplanation.innerHTML = `
            Con un nivel de significancia α = ${results.alpha}, <strong>no existe evidencia estadística suficiente 
            para rechazar la hipótesis nula</strong>. Esto sugiere que los factores estudiados 
            <strong>no muestran diferencias significativas</strong> en el rendimiento de quinua bajo las condiciones del experimento.
        `;

        decisionDetails.innerHTML = `
            <h5 class="mb-3"><i class="fas fa-info-circle text-primary me-2"></i>Interpretación</h5>
            <ul>
                <li><i class="fas fa-arrow-right text-primary me-2"></i>
                    Las diferencias observadas pueden atribuirse al <strong>azar o variación experimental</strong>
                </li>
                <li><i class="fas fa-arrow-right text-primary me-2"></i>
                    Los tratamientos probados producen rendimientos <strong>estadísticamente similares</strong>
                </li>
                <li><i class="fas fa-arrow-right text-primary me-2"></i>
                    La selección de tratamiento puede basarse en otros criterios (costo, disponibilidad, sostenibilidad)
                </li>
            </ul>
            <hr>
            <h5 class="mb-3"><i class="fas fa-lightbulb text-warning me-2"></i>Recomendaciones</h5>
            <p>
                Aunque no se detectaron diferencias significativas, se recomienda:
            </p>
            <ul>
                <li>Aumentar el tamaño de muestra para mayor potencia estadística</li>
                <li>Considerar otros factores que puedan influir en el rendimiento</li>
                <li>Evaluar la variabilidad experimental y condiciones de campo</li>
                <li>Realizar estudios en diferentes temporadas o localidades</li>
            </ul>
        `;
    }

    document.getElementById('decisionSection').style.display = 'block';
}

console.log('anova-calculator.js cargado correctamente');