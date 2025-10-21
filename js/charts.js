/* ========================================
   CHARTS.JS - Visualizaciones con Plotly
   ======================================== */

// Habilitar Visualización
function enableVisualization() {
    document.getElementById('chartSelector').style.display = 'flex';
    document.getElementById('chartsWrapper').style.display = 'block';
    document.getElementById('chartDescriptions').style.display = 'block';

    // Generar todos los gráficos
    generateBoxPlot();
    generateMeansChart();
    generateScatterPlot();
    generateInteractionChart();
    generateResidualsChart();

    // Actualizar descripción inicial
    updateChartDescription('boxplot');
}

// Generar Box Plot
function generateBoxPlot() {
    const traces = [];

    // Box plot por tratamiento
    experimentData.treatments.forEach(treatment => {
        const treatmentData = experimentData.data.filter(d => d.treatment === treatment.id);
        const yields = treatmentData.map(d => d.yield);

        traces.push({
            y: yields,
            type: 'box',
            name: treatment.combination,
            boxmean: 'sd',
            marker: {
                color: getColorForTreatment(treatment.id)
            }
        });
    });

    const layout = {
        title: {
            text: 'Distribución del Rendimiento por Tratamiento',
            font: { size: 18, family: 'Poppins' }
        },
        yaxis: {
            title: 'Rendimiento (kg/ha)',
            gridcolor: '#e0e0e0'
        },
        xaxis: {
            title: 'Tratamientos'
        },
        plot_bgcolor: '#f8f9fa',
        paper_bgcolor: '#ffffff',
        showlegend: false,
        margin: { t: 80, b: 100, l: 80, r: 50 }
    };

    const config = {
        responsive: true,
        displayModeBar: true,
        displaylogo: false
    };

    Plotly.newPlot('boxplotChart', traces, layout, config);
}

// Generar Gráfico de Medias
function generateMeansChart() {
    const traces = [];

    // Gráfico de barras de medias por tratamiento
    const treatments = anovaResults.means.treatments;
    const x = treatments.map(t => t.combination);
    const y = treatments.map(t => t.mean);
    const colors = treatments.map((t, i) => getColorForTreatment(t.treatment));

    traces.push({
        x: x,
        y: y,
        type: 'bar',
        marker: {
            color: colors,
            line: {
                color: '#667eea',
                width: 2
            }
        },
        text: y.map(v => v.toFixed(2)),
        textposition: 'outside',
        name: 'Rendimiento Promedio'
    });

    // Agregar línea de media general
    traces.push({
        x: x,
        y: Array(x.length).fill(anovaResults.grandMean),
        type: 'scatter',
        mode: 'lines',
        name: 'Media General',
        line: {
            color: '#f5576c',
            width: 3,
            dash: 'dash'
        }
    });

    const layout = {
        title: {
            text: 'Rendimiento Promedio por Tratamiento',
            font: { size: 18, family: 'Poppins' }
        },
        yaxis: {
            title: 'Rendimiento (kg/ha)',
            gridcolor: '#e0e0e0'
        },
        xaxis: {
            title: 'Tratamientos',
            tickangle: -45
        },
        plot_bgcolor: '#f8f9fa',
        paper_bgcolor: '#ffffff',
        showlegend: true,
        legend: {
            x: 1,
            xanchor: 'right',
            y: 1
        },
        margin: { t: 80, b: 150, l: 80, r: 50 }
    };

    const config = {
        responsive: true,
        displayModeBar: true,
        displaylogo: false
    };

    Plotly.newPlot('meansChart', traces, layout, config);
}

// Generar Scatter Plot
function generateScatterPlot() {
    const traces = [];

    // Scatter por tratamiento
    experimentData.treatments.forEach(treatment => {
        const treatmentData = experimentData.data.filter(d => d.treatment === treatment.id);
        const x = treatmentData.map((d, i) => i + 1);
        const y = treatmentData.map(d => d.yield);

        traces.push({
            x: x,
            y: y,
            type: 'scatter',
            mode: 'markers',
            name: treatment.combination,
            marker: {
                size: 10,
                color: getColorForTreatment(treatment.id),
                line: {
                    color: '#ffffff',
                    width: 2
                }
            }
        });
    });

    const layout = {
        title: {
            text: 'Dispersión de Observaciones por Tratamiento',
            font: { size: 18, family: 'Poppins' }
        },
        yaxis: {
            title: 'Rendimiento (kg/ha)',
            gridcolor: '#e0e0e0'
        },
        xaxis: {
            title: 'Número de Observación',
            gridcolor: '#e0e0e0'
        },
        plot_bgcolor: '#f8f9fa',
        paper_bgcolor: '#ffffff',
        showlegend: true,
        legend: {
            x: 1.02,
            xanchor: 'left',
            y: 1
        },
        margin: { t: 80, b: 80, l: 80, r: 200 }
    };

    const config = {
        responsive: true,
        displayModeBar: true,
        displaylogo: false
    };

    Plotly.newPlot('scatterChart', traces, layout, config);
}

// Generar Gráfico de Interacción
function generateInteractionChart() {
    const traces = [];

    if (experimentData.designType === 'bifactorial') {
        // Interacción A x B
        const levelsA = experimentData.factors[0].levels;
        const levelsB = experimentData.factors[1].levels;

        levelsB.forEach((levelB, idx) => {
            const x = [];
            const y = [];

            levelsA.forEach(levelA => {
                const data = experimentData.data.filter(d =>
                    d.factorA === levelA && d.factorB === levelB
                );
                const mean = calculateMean(data.map(d => d.yield));

                x.push(levelA);
                y.push(mean);
            });

            traces.push({
                x: x,
                y: y,
                type: 'scatter',
                mode: 'lines+markers',
                name: levelB,
                line: {
                    width: 3
                },
                marker: {
                    size: 12
                }
            });
        });

        var chartTitle = `Interacción: ${experimentData.factors[0].name} × ${experimentData.factors[1].name}`;
    } else {
        // Trifactorial: mostrar A x B para cada nivel de C
        const levelsA = experimentData.factors[0].levels;
        const levelsB = experimentData.factors[1].levels;
        const levelsC = experimentData.factors[2].levels;

        levelsC.forEach((levelC, cIdx) => {
            levelsB.forEach((levelB, bIdx) => {
                const x = [];
                const y = [];

                levelsA.forEach(levelA => {
                    const data = experimentData.data.filter(d =>
                        d.factorA === levelA && d.factorB === levelB && d.factorC === levelC
                    );
                    const mean = calculateMean(data.map(d => d.yield));

                    x.push(levelA);
                    y.push(mean);
                });

                traces.push({
                    x: x,
                    y: y,
                    type: 'scatter',
                    mode: 'lines+markers',
                    name: `${levelB} (${levelC})`,
                    line: {
                        width: 3,
                        dash: cIdx === 0 ? 'solid' : 'dash'
                    },
                    marker: {
                        size: 12
                    }
                });
            });
        });

        var chartTitle = 'Gráfico de Interacciones';
    }

    const layout = {
        title: {
            text: chartTitle,
            font: { size: 18, family: 'Poppins' }
        },
        yaxis: {
            title: 'Rendimiento Promedio (kg/ha)',
            gridcolor: '#e0e0e0'
        },
        xaxis: {
            title: experimentData.factors[0].name,
            gridcolor: '#e0e0e0'
        },
        plot_bgcolor: '#f8f9fa',
        paper_bgcolor: '#ffffff',
        showlegend: true,
        legend: {
            x: 1.02,
            xanchor: 'left',
            y: 1
        },
        margin: { t: 80, b: 80, l: 80, r: 150 }
    };

    const config = {
        responsive: true,
        displayModeBar: true,
        displaylogo: false
    };

    Plotly.newPlot('interactionChart', traces, layout, config);
}

// Generar Gráfico de Residuales
function generateResidualsChart() {
    // Calcular residuales
    const residuals = [];
    const fitted = [];

    experimentData.data.forEach(obs => {
        const treatmentMean = anovaResults.means.treatments.find(t =>
            t.treatment === obs.treatment
        ).mean;

        const residual = obs.yield - treatmentMean;
        residuals.push(residual);
        fitted.push(treatmentMean);
    });

    const trace1 = {
        x: fitted,
        y: residuals,
        type: 'scatter',
        mode: 'markers',
        name: 'Residuales',
        marker: {
            size: 8,
            color: '#667eea',
            opacity: 0.6
        }
    };

    const trace2 = {
        x: fitted,
        y: Array(fitted.length).fill(0),
        type: 'scatter',
        mode: 'lines',
        name: 'Línea cero',
        line: {
            color: '#f5576c',
            width: 2,
            dash: 'dash'
        }
    };

    const layout = {
        title: {
            text: 'Gráfico de Residuales vs Valores Ajustados',
            font: { size: 18, family: 'Poppins' }
        },
        yaxis: {
            title: 'Residuales',
            gridcolor: '#e0e0e0',
            zeroline: true
        },
        xaxis: {
            title: 'Valores Ajustados (kg/ha)',
            gridcolor: '#e0e0e0'
        },
        plot_bgcolor: '#f8f9fa',
        paper_bgcolor: '#ffffff',
        showlegend: true,
        margin: { t: 80, b: 80, l: 80, r: 50 }
    };

    const config = {
        responsive: true,
        displayModeBar: true,
        displaylogo: false
    };

    Plotly.newPlot('residualsChart', [trace1, trace2], layout, config);
}

// Obtener Color por Tratamiento
function getColorForTreatment(treatmentId) {
    const colors = [
        '#667eea', '#764ba2', '#f093fb', '#f5576c',
        '#11998e', '#38ef7d', '#4facfe', '#00f2fe',
        '#fa709a', '#fee140', '#30cfd0', '#330867'
    ];

    const index = parseInt(treatmentId.replace('T', '')) - 1;
    return colors[index % colors.length];
}

// Actualizar Descripción del Gráfico
function updateChartDescription(chartType) {
    const descriptions = {
        boxplot: 'El diagrama de caja muestra la distribución del rendimiento para cada tratamiento. La línea central representa la mediana, la caja muestra el rango intercuartílico (IQR), y los bigotes extienden hasta 1.5×IQR. Los puntos fuera son valores atípicos potenciales.',
        means: 'Este gráfico de barras muestra el rendimiento promedio de cada tratamiento. La línea discontinua roja indica la media general del experimento. Permite identificar fácilmente qué tratamientos superan o están por debajo del promedio general.',
        scatter: 'El gráfico de dispersión muestra todas las observaciones individuales agrupadas por tratamiento. Permite visualizar la variabilidad dentro de cada tratamiento y detectar patrones o valores atípicos.',
        interaction: 'El gráfico de interacción muestra cómo el efecto de un factor depende del nivel de otro factor. Las líneas paralelas indican ausencia de interacción, mientras que líneas no paralelas o cruzadas sugieren interacción significativa entre factores.',
        residuals: 'El gráfico de residuales vs valores ajustados verifica los supuestos del modelo ANOVA. Los residuales deberían distribuirse aleatoriamente alrededor de cero, sin patrones evidentes. Patrones sistemáticos sugieren problemas con el modelo.'
    };

    document.getElementById('chartDescription').textContent = descriptions[chartType];
}

console.log('charts.js cargado correctamente');