/* ========================================
   MAIN.JS - Control Principal del Dashboard
   ======================================== */

// Variables Globales
let currentDesignType = null;
let currentModel = null;
let experimentData = null;
let anovaResults = null;
let selectedAlpha = 0.05;

// Inicialización del Dashboard
document.addEventListener('DOMContentLoaded', function () {
    console.log('Dashboard DCA Quinua - Inicializando...');

    // Simular carga
    simulateLoading();

    // Inicializar componentes
    initializeNavbar();
    initializeSmoothScroll();
    initializeBackToTop();
    initializeDesignTypeSelector();
    initializeAlphaSelector();
    initializeChartSelector();
    initializeFloatingControls();

    console.log('Dashboard inicializado correctamente');
});

// Simulación de Carga
function simulateLoading() {
    const loader = document.getElementById('loader');
    const progress = document.getElementById('loadingProgress');
    let width = 0;

    const interval = setInterval(() => {
        if (width >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                loader.classList.add('fade-out');
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 500);
            }, 300);
        } else {
            width += 2;
            progress.style.width = width + '%';
        }
    }, 30);
}

// Inicializar Navbar
function initializeNavbar() {
    const navbar = document.getElementById('mainNav');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Smooth Scroll
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Back to Top Button
function initializeBackToTop() {
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Inicializar Selector de Tipo de Diseño
function initializeDesignTypeSelector() {
    const designTypeInputs = document.querySelectorAll('input[name="designType"]');

    designTypeInputs.forEach(input => {
        input.addEventListener('change', function () {
            currentDesignType = this.value;
            console.log('Tipo de diseño seleccionado:', currentDesignType);

            // Mostrar contenedor de modelos
            document.getElementById('modelsContainer').style.display = 'block';

            // Generar grid de modelos
            generateModelsGrid(currentDesignType);

            // Scroll suave a modelos
            setTimeout(() => {
                document.getElementById('modelsContainer').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }, 300);
        });
    });
}

// Generar Grid de Modelos
function generateModelsGrid(designType) {
    const modelsGrid = document.getElementById('modelsGrid');
    modelsGrid.innerHTML = '';

    const models = getModelsByDesignType(designType);

    models.forEach((model, index) => {
        const modelCard = createModelCard(model, index + 1);
        modelsGrid.appendChild(modelCard);
    });

    // Añadir animación
    modelsGrid.querySelectorAll('.model-card').forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('animate-fadeInUp');
    });
}

// Crear Card de Modelo
function createModelCard(model, modelNumber) {
    const col = document.createElement('div');
    col.className = 'col-lg-4 col-md-6';

    col.innerHTML = `
        <div class="model-card" data-model="${modelNumber}">
            <span class="model-badge">Modelo ${modelNumber}</span>
            <div class="model-icon ${model.iconClass}">
                <i class="${model.icon}"></i>
            </div>
            <h4>${model.name}</h4>
            <p class="model-subtitle">${model.subtitle}</p>
            <ul class="model-features">
                ${model.features.map(feature => `
                    <li class="feature-item">
                        <i class="fas fa-check-circle text-success me-2"></i>
                        ${feature}
                    </li>
                `).join('')}
            </ul>
            <div class="model-complexity">
                <span class="complexity-label">Complejidad:</span>
                <div class="complexity-bars">
                    ${generateComplexityBars(model.complexity)}
                </div>
            </div>
            <button class="btn btn-model mt-3">
                <i class="fas fa-arrow-right me-2"></i>Seleccionar Modelo
            </button>
        </div>
    `;

    // Event Listener para seleccionar modelo
    const card = col.querySelector('.model-card');
    const button = col.querySelector('.btn-model');

    button.addEventListener('click', () => {
        selectModel(modelNumber, model);
    });

    return col;
}

// Generar barras de complejidad
function generateComplexityBars(complexity) {
    let bars = '';
    for (let i = 0; i < 5; i++) {
        bars += `<span class="bar ${i < complexity ? 'active' : ''}"></span>`;
    }
    return bars;
}

// Seleccionar Modelo
function selectModel(modelNumber, modelData) {
    currentModel = {
        number: modelNumber,
        data: modelData
    };

    console.log('Modelo seleccionado:', currentModel);

    // Actualizar UI
    document.querySelectorAll('.model-card').forEach(card => {
        card.classList.remove('selected');
    });
    document.querySelector(`[data-model="${modelNumber}"]`).classList.add('selected');

    // Mostrar información del modelo seleccionado
    displaySelectedModel();

    // Mostrar fórmula
    displayModelFormula();

    // Habilitar generación de datos
    document.getElementById('generateDataBtn').disabled = false;

    // Scroll a datos
    setTimeout(() => {
        document.getElementById('data').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }, 500);
}

// Mostrar Modelo Seleccionado
function displaySelectedModel() {
    const container = document.getElementById('selectedModelDisplay');
    const content = document.getElementById('selectedModelContent');

    content.innerHTML = `
        <div class="row align-items-center">
            <div class="col-md-3 text-center">
                <div class="model-icon-large">
                    <i class="${currentModel.data.icon}"></i>
                </div>
            </div>
            <div class="col-md-9">
                <h4 class="mb-3">
                    <span class="badge bg-primary me-2">Modelo ${currentModel.number}</span>
                    ${currentModel.data.name}
                </h4>
                <p class="lead">${currentModel.data.description}</p>
                <div class="row mt-4">
                    <div class="col-md-6">
                        <div class="advantages-box">
                            <h6 class="text-success mb-3"><i class="fas fa-plus-circle me-2"></i>Ventajas:</h6>
                            <ul class="styled-list">
                                ${currentModel.data.advantages.map(adv => `
                                    <li><i class="fas fa-check text-success me-2"></i>${adv}</li>
                                `).join('')}
                            </ul>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="limitations-box">
                            <h6 class="text-warning mb-3"><i class="fas fa-exclamation-triangle me-2"></i>Limitaciones:</h6>
                            <ul class="styled-list">
                                ${currentModel.data.limitations.map(lim => `
                                    <li><i class="fas fa-minus-circle text-warning me-2"></i>${lim}</li>
                                `).join('')}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.style.display = 'block';
}

// Mostrar Fórmula del Modelo
function displayModelFormula() {
    const container = document.getElementById('formulaDisplay');
    const content = document.getElementById('formulaContent');

    content.innerHTML = `
        <div class="equations-container">
            <div class="text-center mb-4">
                <h4 class="text-primary">Modelo Matemático</h4>
                <div class="formula-box-large mt-3">
                    ${currentModel.data.formula}
                </div>
            </div>
            <div class="row mt-4">
                <div class="col-12">
                    <h5 class="text-primary mb-3">Donde:</h5>
                    <div class="row">
                        ${currentModel.data.formulaTerms.map(term => `
                            <div class="col-md-6 mb-3">
                                <div class="formula-box">
                                    <strong>${term.symbol}</strong> = ${term.description}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;

    container.style.display = 'block';
}

// Inicializar Selector de Alpha
function initializeAlphaSelector() {
    const alphaSelect = document.getElementById('alphaLevel');

    alphaSelect.addEventListener('change', function () {
        selectedAlpha = parseFloat(this.value);
        updateConfidenceDisplay();
        console.log('Nivel de significancia seleccionado:', selectedAlpha);
    });
}

// Actualizar Display de Confianza
function updateConfidenceDisplay() {
    const confidence = (1 - selectedAlpha) * 100;
    document.getElementById('confidenceLevel').textContent = (1 - selectedAlpha).toFixed(2);
    document.getElementById('confidenceFill').style.width = confidence + '%';
    document.getElementById('confidenceFill').textContent = confidence.toFixed(0) + '%';
}

// Generar Datos - Event Listener
document.getElementById('generateDataBtn').addEventListener('click', function () {
    if (!currentModel) {
        alert('Por favor, selecciona un modelo primero');
        return;
    }

    // Generar datos
    experimentData = generateExperimentData(currentDesignType, currentModel);
    console.log('Datos generados:', experimentData);

    // Actualizar UI
    updateDataInfo();
    displayFactors();

    // Habilitar botones
    document.getElementById('viewDataBtn').disabled = false;
    document.getElementById('viewStatsBtn').disabled = false;
    document.getElementById('calculateBtn').disabled = false;

    // Mostrar notificación
    showNotification('Datos generados exitosamente', 'success');
});

// Actualizar Información de Datos
function updateDataInfo() {
    document.getElementById('totalObservations').textContent = experimentData.totalObservations;
    document.getElementById('totalTreatments').textContent = experimentData.treatments.length;
    document.getElementById('totalReplications').textContent = experimentData.replications;
}

// Mostrar Factores
function displayFactors() {
    const factorsGrid = document.getElementById('factorsGrid');
    factorsGrid.innerHTML = '';

    experimentData.factors.forEach((factor, index) => {
        const factorCard = createFactorCard(factor, index);
        factorsGrid.appendChild(factorCard);
    });
}

// Crear Card de Factor
function createFactorCard(factor, index) {
    const colors = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    ];

    const col = document.createElement('div');
    col.className = `col-md-${12 / experimentData.factors.length}`;

    col.innerHTML = `
        <div class="factor-card animate-fadeInUp" style="animation-delay: ${index * 0.1}s">
            <div class="factor-icon" style="background: ${colors[index]}">
                <i class="${factor.icon}"></i>
            </div>
            <h4 class="text-center mb-2">${factor.name}</h4>
            <p class="text-center text-secondary mb-3">${factor.description}</p>
            <div class="factor-divider"></div>
            <h6 class="text-primary mb-3 text-center">Niveles (${factor.levels.length}):</h6>
            <ul class="factor-levels">
                ${factor.levels.map((level, idx) => `
                    <li>
                        <span class="level-code">${String.fromCharCode(65 + idx)}${index + 1}</span>
                        <span class="level-name">${level}</span>
                    </li>
                `).join('')}
            </ul>
            <div class="factor-footer">
                <i class="fas fa-info-circle me-2"></i>
                Factor ${String.fromCharCode(65 + index)}
            </div>
        </div>
    `;

    return col;
}

// Ver Tabla de Datos
document.getElementById('viewDataBtn').addEventListener('click', function () {
    displayDataTable();
    document.getElementById('dataTableContainer').style.display = 'block';

    setTimeout(() => {
        document.getElementById('dataTableContainer').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }, 300);
});

// Ver Estadísticas
document.getElementById('viewStatsBtn').addEventListener('click', function () {
    displayStatistics();
    document.getElementById('statisticsContainer').style.display = 'block';

    setTimeout(() => {
        document.getElementById('statisticsContainer').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }, 300);
});

// Realizar Cálculos ANOVA
document.getElementById('calculateBtn').addEventListener('click', function () {
    // Actualizar paso del timeline
    updateTimelineStep(3);

    // Realizar cálculos
    anovaResults = performANOVA(experimentData, currentDesignType, currentModel);
    console.log('Resultados ANOVA:', anovaResults);

    // Mostrar cálculos paso a paso
    displayCalculationsStepByStep(anovaResults);

    // Mostrar tabla ANOVA
    displayANOVATable(anovaResults);

    // Mostrar decisión
    displayDecision(anovaResults);

    // Habilitar visualización
    enableVisualization();

    // Mostrar interpretación
    displayInterpretation(anovaResults);

    // Mostrar conclusiones
    displayConclusions(anovaResults);
    // Generar comparación de modelos
    setTimeout(() => {
        generateModelComparison();
    }, 500);

    // Actualizar paso final
    updateTimelineStep(5);

    // Scroll a resultados
    setTimeout(() => {
        document.getElementById('anovaTableSection').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }, 500);
});

// Actualizar Paso del Timeline
function updateTimelineStep(step) {
    for (let i = 1; i <= step; i++) {
        document.getElementById(`step${i}`).classList.add('completed');
    }
    document.getElementById(`step${step}`).classList.add('active');
}

// Inicializar Selector de Gráficos
function initializeChartSelector() {
    const chartButtons = document.querySelectorAll('.btn-chart-type');

    chartButtons.forEach(button => {
        button.addEventListener('click', function () {
            const chartType = this.dataset.chart;

            // Actualizar botones activos
            chartButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Mostrar panel correspondiente
            showChartPanel(chartType);
        });
    });
}

// Mostrar Panel de Gráfico
function showChartPanel(chartType) {
    document.querySelectorAll('.chart-panel').forEach(panel => {
        panel.classList.remove('active');
    });

    document.getElementById(`${chartType}Panel`).classList.add('active');

    // Actualizar descripción
    updateChartDescription(chartType);
}

// Inicializar Controles Flotantes
function initializeFloatingControls() {
    // Dark Mode Toggle
    document.getElementById('darkModeToggle').addEventListener('click', toggleDarkMode);

    // Reset Dashboard
    document.getElementById('resetDashboard').addEventListener('click', resetDashboard);

    // Help Button
    document.getElementById('helpBtn').addEventListener('click', showHelp);
}

// Toggle Dark Mode
function toggleDarkMode() {
    document.body.setAttribute('data-theme',
        document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'
    );

    const icon = document.querySelector('#darkModeToggle i');
    icon.className = document.body.getAttribute('data-theme') === 'dark' ?
        'fas fa-sun' : 'fas fa-moon';
}

// Reset Dashboard
function resetDashboard() {
    if (confirm('¿Estás seguro de que deseas reiniciar el dashboard? Se perderán todos los datos.')) {
        location.reload();
    }
}

// Mostrar Ayuda
function showHelp() {
    alert('Dashboard de Diseño Completamente al Azar\n\n' +
        '1. Selecciona el tipo de diseño (Bifactorial o Trifactorial)\n' +
        '2. Elige uno de los 6 modelos disponibles\n' +
        '3. Genera datos experimentales\n' +
        '4. Realiza el análisis ANOVA\n' +
        '5. Explora visualizaciones y conclusiones');
}

// Mostrar Notificación
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} notification-slide`;
    notification.style.position = 'fixed';
    notification.style.top = '100px';
    notification.style.right = '20px';
    notification.style.zIndex = '9999';
    notification.style.minWidth = '300px';
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'} me-2"></i>
        ${message}
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Exportar a PDF
document.getElementById('exportPDF').addEventListener('click', function () {
    window.print();
});

// Exportar a Excel
document.getElementById('exportExcel').addEventListener('click', function () {
    exportToExcel();
});

// Exportar a Word
document.getElementById('exportWord').addEventListener('click', function () {
    alert('Función de exportación a Word en desarrollo');
});

// Imprimir Reporte
document.getElementById('printReport').addEventListener('click', function () {
    window.print();
});

// Exportar CSV
document.getElementById('exportCSV').addEventListener('click', function () {
    exportToCSV();
});

console.log('main.js cargado correctamente');