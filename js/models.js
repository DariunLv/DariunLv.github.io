/* ========================================
   MODELS.JS - Definición de Modelos DCA
   ======================================== */

// Obtener Modelos según Tipo de Diseño
function getModelsByDesignType(designType) {
    const baseModels = [
        {
            name: 'DCA Balanceado',
            subtitle: 'Muestreo balanceado sin submuestreo',
            description: 'Diseño donde todos los tratamientos tienen el mismo número de repeticiones, sin submuestreo.',
            icon: 'fas fa-balance-scale',
            iconClass: 'balanced',
            complexity: 2,
            features: [
                'Réplicas iguales para todos los tratamientos',
                'Sin submuestreo',
                'Análisis ANOVA estándar',
                'Mayor precisión estadística'
            ],
            advantages: [
                'Análisis estadístico más sencillo',
                'Máxima potencia estadística',
                'Fácil interpretación de resultados',
                'Diseño óptimo cuando es factible'
            ],
            limitations: [
                'Requiere recursos uniformes',
                'Menos flexible ante limitaciones',
                'No aprovecha información de submuestras'
            ],
            formula: designType === 'bifactorial' ?
                'y<sub>ijk</sub> = μ + α<sub>i</sub> + β<sub>j</sub> + (αβ)<sub>ij</sub> + ε<sub>ijk</sub>' :
                'y<sub>ijkl</sub> = μ + α<sub>i</sub> + β<sub>j</sub> + γ<sub>k</sub> + (αβ)<sub>ij</sub> + (αγ)<sub>ik</sub> + (βγ)<sub>jk</sub> + (αβγ)<sub>ijk</sub> + ε<sub>ijkl</sub>',
            formulaTerms: designType === 'bifactorial' ? [
                { symbol: 'y<sub>ijk</sub>', description: 'Observación del tratamiento ij en la réplica k' },
                { symbol: 'μ', description: 'Media general del experimento' },
                { symbol: 'α<sub>i</sub>', description: 'Efecto del nivel i del Factor A' },
                { symbol: 'β<sub>j</sub>', description: 'Efecto del nivel j del Factor B' },
                { symbol: '(αβ)<sub>ij</sub>', description: 'Efecto de interacción entre Factor A y Factor B' },
                { symbol: 'ε<sub>ijk</sub>', description: 'Error experimental aleatorio' }
            ] : [
                { symbol: 'y<sub>ijkl</sub>', description: 'Observación del tratamiento ijk en la réplica l' },
                { symbol: 'μ', description: 'Media general del experimento' },
                { symbol: 'α<sub>i</sub>', description: 'Efecto del nivel i del Factor A' },
                { symbol: 'β<sub>j</sub>', description: 'Efecto del nivel j del Factor B' },
                { symbol: 'γ<sub>k</sub>', description: 'Efecto del nivel k del Factor C' },
                { symbol: '(αβ)<sub>ij</sub>', description: 'Interacción Factor A × Factor B' },
                { symbol: '(αγ)<sub>ik</sub>', description: 'Interacción Factor A × Factor C' },
                { symbol: '(βγ)<sub>jk</sub>', description: 'Interacción Factor B × Factor C' },
                { symbol: '(αβγ)<sub>ijk</sub>', description: 'Interacción triple A × B × C' },
                { symbol: 'ε<sub>ijkl</sub>', description: 'Error experimental aleatorio' }
            ]
        },
        {
            name: 'DCA No Balanceado',
            subtitle: 'Muestreo no balanceado sin submuestreo',
            description: 'Diseño con número diferente de repeticiones entre tratamientos, sin submuestreo.',
            icon: 'fas fa-not-equal',
            iconClass: 'mixed1',
            complexity: 3,
            features: [
                'Réplicas variables entre tratamientos',
                'Sin submuestreo',
                'Requiere métodos especiales de análisis',
                'Mayor flexibilidad práctica'
            ],
            advantages: [
                'Adaptable a restricciones prácticas',
                'Aprovecha todos los datos disponibles',
                'Más realista en condiciones de campo',
                'Flexible ante pérdidas de unidades'
            ],
            limitations: [
                'Análisis más complejo',
                'Menor potencia estadística',
                'Interpretación más cuidadosa',
                'Posibles sesgos si no se diseña bien'
            ],
            formula: designType === 'bifactorial' ?
                'y<sub>ijk</sub> = μ + α<sub>i</sub> + β<sub>j</sub> + (αβ)<sub>ij</sub> + ε<sub>ijk</sub>' :
                'y<sub>ijkl</sub> = μ + α<sub>i</sub> + β<sub>j</sub> + γ<sub>k</sub> + (αβ)<sub>ij</sub> + (αγ)<sub>ik</sub> + (βγ)<sub>jk</sub> + (αβγ)<sub>ijk</sub> + ε<sub>ijkl</sub>',
            formulaTerms: designType === 'bifactorial' ? [
                { symbol: 'y<sub>ijk</sub>', description: 'Observación del tratamiento ij en la réplica k' },
                { symbol: 'μ', description: 'Media general del experimento' },
                { symbol: 'α<sub>i</sub>', description: 'Efecto del nivel i del Factor A' },
                { symbol: 'β<sub>j</sub>', description: 'Efecto del nivel j del Factor B' },
                { symbol: '(αβ)<sub>ij</sub>', description: 'Efecto de interacción A × B' },
                { symbol: 'ε<sub>ijk</sub>', description: 'Error experimental aleatorio' },
                { symbol: 'n<sub>ij</sub>', description: 'Número de réplicas (variable por tratamiento)' }
            ] : [
                { symbol: 'y<sub>ijkl</sub>', description: 'Observación del tratamiento ijk en la réplica l' },
                { symbol: 'μ', description: 'Media general del experimento' },
                { symbol: 'α<sub>i</sub>', description: 'Efecto del nivel i del Factor A' },
                { symbol: 'β<sub>j</sub>', description: 'Efecto del nivel j del Factor B' },
                { symbol: 'γ<sub>k</sub>', description: 'Efecto del nivel k del Factor C' },
                { symbol: '(αβ)<sub>ij</sub>', description: 'Interacción A × B' },
                { symbol: '(αγ)<sub>ik</sub>', description: 'Interacción A × C' },
                { symbol: '(βγ)<sub>jk</sub>', description: 'Interacción B × C' },
                { symbol: '(αβγ)<sub>ijk</sub>', description: 'Interacción triple' },
                { symbol: 'ε<sub>ijkl</sub>', description: 'Error experimental' },
                { symbol: 'n<sub>ijk</sub>', description: 'Réplicas variables' }
            ]
        },
        {
            name: 'DCA Balanceado con Submuestreo Balanceado',
            subtitle: 'Muestreo y submuestreo balanceados',
            description: 'Diseño balanceado donde se toman múltiples submuestras por unidad experimental, todas en igual número.',
            icon: 'fas fa-layer-group',
            iconClass: 'mixed2',
            complexity: 4,
            features: [
                'Réplicas balanceadas',
                'Submuestras iguales por unidad',
                'Dos niveles de error',
                'Mayor información por unidad'
            ],
            advantages: [
                'Estima variabilidad intra-unidad',
                'Mayor precisión en mediciones',
                'Detecta heterogeneidad dentro de unidades',
                'Análisis jerárquico completo'
            ],
            limitations: [
                'Mayor costo y tiempo',
                'Análisis más complejo',
                'Requiere ANOVA anidado',
                'Puede no reducir error experimental'
            ],
            formula: designType === 'bifactorial' ?
                'y<sub>ijkm</sub> = μ + α<sub>i</sub> + β<sub>j</sub> + (αβ)<sub>ij</sub> + ε<sub>ijk</sub> + η<sub>ijkm</sub>' :
                'y<sub>ijklm</sub> = μ + α<sub>i</sub> + β<sub>j</sub> + γ<sub>k</sub> + (αβ)<sub>ij</sub> + (αγ)<sub>ik</sub> + (βγ)<sub>jk</sub> + (αβγ)<sub>ijk</sub> + ε<sub>ijkl</sub> + η<sub>ijklm</sub>',
            formulaTerms: designType === 'bifactorial' ? [
                { symbol: 'y<sub>ijkm</sub>', description: 'Submuestra m de la réplica k del tratamiento ij' },
                { symbol: 'μ', description: 'Media general' },
                { symbol: 'α<sub>i</sub>', description: 'Efecto Factor A nivel i' },
                { symbol: 'β<sub>j</sub>', description: 'Efecto Factor B nivel j' },
                { symbol: '(αβ)<sub>ij</sub>', description: 'Interacción A × B' },
                { symbol: 'ε<sub>ijk</sub>', description: 'Error experimental (entre unidades)' },
                { symbol: 'η<sub>ijkm</sub>', description: 'Error de submuestreo (dentro de unidades)' },
                { symbol: 'm', description: 'Número fijo de submuestras por unidad' }
            ] : [
                { symbol: 'y<sub>ijklm</sub>', description: 'Submuestra m de la réplica l' },
                { symbol: 'μ', description: 'Media general' },
                { symbol: 'α<sub>i</sub>, β<sub>j</sub>, γ<sub>k</sub>', description: 'Efectos principales' },
                { symbol: 'Interacciones', description: 'Todos los términos de interacción' },
                { symbol: 'ε<sub>ijkl</sub>', description: 'Error experimental' },
                { symbol: 'η<sub>ijklm</sub>', description: 'Error de submuestreo' },
                { symbol: 'm', description: 'Submuestras balanceadas' }
            ]
        },
        {
            name: 'DCA Balanceado con Submuestreo No Balanceado',
            subtitle: 'Muestreo balanceado, submuestreo variable',
            description: 'Diseño balanceado con número variable de submuestras entre unidades experimentales.',
            icon: 'fas fa-exchange-alt',
            iconClass: 'unbalanced',
            complexity: 4,
            features: [
                'Réplicas balanceadas',
                'Submuestras variables',
                'Análisis jerárquico desbalanceado',
                'Flexibilidad en submuestreo'
            ],
            advantages: [
                'Adaptable a condiciones reales',
                'No pierde unidades por falta de submuestras',
                'Aprovecha toda la información',
                'Realista en campo'
            ],
            limitations: [
                'Análisis complejo',
                'Ponderación necesaria',
                'Software especializado',
                'Interpretación cuidadosa'
            ],
            formula: designType === 'bifactorial' ?
                'y<sub>ijkm</sub> = μ + α<sub>i</sub> + β<sub>j</sub> + (αβ)<sub>ij</sub> + ε<sub>ijk</sub> + η<sub>ijkm</sub>' :
                'y<sub>ijklm</sub> = μ + α<sub>i</sub> + β<sub>j</sub> + γ<sub>k</sub> + (αβ)<sub>ij</sub> + (αγ)<sub>ik</sub> + (βγ)<sub>jk</sub> + (αβγ)<sub>ijk</sub> + ε<sub>ijkl</sub> + η<sub>ijklm</sub>',
            formulaTerms: designType === 'bifactorial' ? [
                { symbol: 'y<sub>ijkm</sub>', description: 'Submuestra m (variable) de la unidad ijk' },
                { symbol: 'μ', description: 'Media general' },
                { symbol: 'α<sub>i</sub>', description: 'Efecto Factor A' },
                { symbol: 'β<sub>j</sub>', description: 'Efecto Factor B' },
                { symbol: '(αβ)<sub>ij</sub>', description: 'Interacción A × B' },
                { symbol: 'ε<sub>ijk</sub>', description: 'Error experimental' },
                { symbol: 'η<sub>ijkm</sub>', description: 'Error de submuestreo' },
                { symbol: 'm<sub>ijk</sub>', description: 'Número variable de submuestras' }
            ] : [
                { symbol: 'y<sub>ijklm</sub>', description: 'Observación con submuestreo variable' },
                { symbol: 'Efectos', description: 'Todos los efectos principales e interacciones' },
                { symbol: 'ε<sub>ijkl</sub>', description: 'Error experimental' },
                { symbol: 'η<sub>ijklm</sub>', description: 'Error de submuestreo variable' },
                { symbol: 'm<sub>ijkl</sub>', description: 'Submuestras variables por unidad' }
            ]
        },
        {
            name: 'DCA No Balanceado con Submuestreo Balanceado',
            subtitle: 'Muestreo variable, submuestreo fijo',
            description: 'Diseño con réplicas variables pero submuestras fijas dentro de cada unidad experimental.',
            icon: 'fas fa-random',
            iconClass: 'mixed1',
            complexity: 5,
            features: [
                'Réplicas variables por tratamiento',
                'Submuestras fijas por unidad',
                'Análisis mixto',
                'Combina flexibilidad y estructura'
            ],
            advantages: [
                'Flexible en número de unidades',
                'Estructurado en submuestreo',
                'Útil con restricciones parciales',
                'Balance entre precisión y factibilidad'
            ],
            limitations: [
                'Análisis muy complejo',
                'Requiere software avanzado',
                'Interpretación demandante',
                'Difícil planificación'
            ],
            formula: designType === 'bifactorial' ?
                'y<sub>ijkm</sub> = μ + α<sub>i</sub> + β<sub>j</sub> + (αβ)<sub>ij</sub> + ε<sub>ijk</sub> + η<sub>ijkm</sub>' :
                'y<sub>ijklm</sub> = μ + α<sub>i</sub> + β<sub>j</sub> + γ<sub>k</sub> + (αβ)<sub>ij</sub> + (αγ)<sub>ik</sub> + (βγ)<sub>jk</sub> + (αβγ)<sub>ijk</sub> + ε<sub>ijkl</sub> + η<sub>ijklm</sub>',
            formulaTerms: designType === 'bifactorial' ? [
                { symbol: 'y<sub>ijkm</sub>', description: 'Submuestra m de unidad con réplicas variables' },
                { symbol: 'n<sub>ij</sub>', description: 'Réplicas variables por tratamiento' },
                { symbol: 'm', description: 'Submuestras fijas por unidad' },
                { symbol: 'α<sub>i</sub>, β<sub>j</sub>', description: 'Efectos principales' },
                { symbol: '(αβ)<sub>ij</sub>', description: 'Interacción' },
                { symbol: 'ε<sub>ijk</sub>', description: 'Error experimental (variable)' },
                { symbol: 'η<sub>ijkm</sub>', description: 'Error submuestreo (fijo)' }
            ] : [
                { symbol: 'Diseño mixto', description: 'Combina réplicas variables con submuestras fijas' },
                { symbol: 'n<sub>ijk</sub>', description: 'Réplicas no balanceadas' },
                { symbol: 'm', description: 'Submuestras balanceadas' },
                { symbol: 'Efectos', description: 'Todos los términos del modelo trifactorial' },
                { symbol: 'Errores', description: 'Dos niveles de error (experimental y submuestreo)' }
            ]
        },
        {
            name: 'DCA No Balanceado con Submuestreo No Balanceado',
            subtitle: 'Completamente desbalanceado',
            description: 'Diseño más flexible donde tanto réplicas como submuestras son variables. Máxima complejidad.',
            icon: 'fas fa-project-diagram',
            iconClass: 'unbalanced',
            complexity: 5,
            features: [
                'Réplicas completamente variables',
                'Submuestras variables',
                'Máxima flexibilidad',
                'Análisis de máxima complejidad'
            ],
            advantages: [
                'Máxima adaptabilidad a restricciones',
                'Aprovecha todos los datos disponibles',
                'Realista en condiciones adversas',
                'No pierde información'
            ],
            limitations: [
                'Análisis extremadamente complejo',
                'Requiere software muy especializado',
                'Menor potencia estadística',
                'Interpretación muy cuidadosa',
                'Difícil validación de supuestos'
            ],
            formula: designType === 'bifactorial' ?
                'y<sub>ijkm</sub> = μ + α<sub>i</sub> + β<sub>j</sub> + (αβ)<sub>ij</sub> + ε<sub>ijk</sub> + η<sub>ijkm</sub>' :
                'y<sub>ijklm</sub> = μ + α<sub>i</sub> + β<sub>j</sub> + γ<sub>k</sub> + (αβ)<sub>ij</sub> + (αγ)<sub>ik</sub> + (βγ)<sub>jk</sub> + (αβγ)<sub>ijk</sub> + ε<sub>ijkl</sub> + η<sub>ijklm</sub>',
            formulaTerms: designType === 'bifactorial' ? [
                { symbol: 'y<sub>ijkm</sub>', description: 'Observación completamente variable' },
                { symbol: 'n<sub>ij</sub>', description: 'Réplicas variables por tratamiento ij' },
                { symbol: 'm<sub>ijk</sub>', description: 'Submuestras variables por unidad ijk' },
                { symbol: 'Todos los efectos', description: 'Efectos principales e interacciones' },
                { symbol: 'ε<sub>ijk</sub>', description: 'Error experimental (desbalanceado)' },
                { symbol: 'η<sub>ijkm</sub>', description: 'Error submuestreo (desbalanceado)' }
            ] : [
                { symbol: 'Máxima complejidad', description: 'Todos los niveles son variables' },
                { symbol: 'n<sub>ijk</sub>', description: 'Réplicas completamente variables' },
                { symbol: 'm<sub>ijkl</sub>', description: 'Submuestras completamente variables' },
                { symbol: 'Estructura jerárquica', description: 'Anidamiento completo desbalanceado' },
                { symbol: 'Análisis avanzado', description: 'Requiere modelos mixtos o GLM' }
            ]
        }
    ];

    return baseModels;
}

console.log('models.js cargado correctamente');