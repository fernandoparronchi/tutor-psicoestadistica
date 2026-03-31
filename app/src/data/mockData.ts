export interface Unidad {
  id: string;
  titulo: string;
  descripcion: string;
  numero: number;
  temas: Tema[];
}

export interface Tema {
  id: string;
  titulo: string;
  tipo: 'apunte' | 'complementario';
  url?: string;
}

export interface TP {
  id: string;
  numero: number;
  titulo: string;
  unidadIds: string[];
  consignas: Consigna[];
}

export interface Consigna {
  id: string;
  pregunta: string;
  opciones: string[];
  respuestaCorrectaIndex: number;
}

export interface PasoGuia {
  id: string;
  titulo: string;
  descripcion: string;
}

export interface GuiaSoftware {
  id: string;
  herramienta: 'Excel' | 'SPSS';
  titulo: string;
  descripcion: string;
  url?: string | null;
  pasosInteractivos?: PasoGuia[];
}

export const unidadesMock: Unidad[] = [
  {
    id: 'u1',
    numero: 1,
    titulo: 'Introducción y Variables',
    descripcion: 'Conceptos fundamentales y primeros pasos en el manejo de datos (Niveles de medición, tipos de variables).',
    temas: [
      { id: 't1_1', titulo: 'Apunte Base: Introducción (2024)', tipo: 'apunte', url: '/apuntes/Unidad 1 - Introduccion-2024.docx' },
      { id: 't1_2', titulo: 'La angustia matemática', tipo: 'complementario', url: '/apuntes/Unidad 1 - La angustia matemática.doc' },
      { id: 't1_3', titulo: 'Por qué aprender Estadística', tipo: 'complementario', url: '/apuntes/Unidad 1 - POR QUE APRENDER ESTADÍSTICA.doc' }
    ]
  },
  {
    id: 'u2',
    numero: 2,
    titulo: 'Tabulación, carga y codificación',
    descripcion: 'Armado de matrices y tablas de frecuencias simples y agrupadas.',
    temas: [
      { id: 't2_1', titulo: 'Apunte Base: Tabulación (2026)', tipo: 'apunte', url: '/apuntes/Unidad 2 - Tabulación 2026.docx' },
      { id: 't2_2', titulo: 'Tabulación (Versión Anterior)', tipo: 'complementario', url: '/apuntes/Unidad 2 - Tabulación.docx' }
    ]
  }
];

export const tpsMock: TP[] = [
  {
    id: 'tp1',
    numero: 1,
    titulo: 'Niveles de Medición',
    unidadIds: ['u1'],
    consignas: [
      {
        id: 'c1_1',
        pregunta: '¿Cuál es el nivel de medición de la variable "Estado Civil" (Soltero, Casado, Viudo, Divorciado)?',
        opciones: ['Nominal', 'Ordinal', 'Intervalar', 'De Razón'],
        respuestaCorrectaIndex: 0
      },
      {
        id: 'c1_2',
        pregunta: '¿Qué tipo de variable es "Cantidad de hijos"?',
        opciones: ['Cualitativa', 'Cuantitativa Continua', 'Cuantitativa Discreta', 'Ninguna de las anteriores'],
        respuestaCorrectaIndex: 2
      }
    ]
  },
  {
    id: 'tp2',
    numero: 2,
    titulo: 'Tabulación y Gráficos',
    unidadIds: ['u2', 'u3'],
    consignas: [
      {
        id: 'c2_1',
        pregunta: '¿Qué mide la Frecuencia Absoluta (fa)?',
        opciones: ['El porcentaje total', 'La cantidad exacta de veces que se repite un valor', 'El rango de la variable', 'La suma de todos los valores'],
        respuestaCorrectaIndex: 1
      }
    ]
  }
];

export const guiasMock: GuiaSoftware[] = [
  {
    id: 'g1',
    herramienta: 'Excel',
    titulo: 'Calcular Frecuencias con Excel',
    descripcion: 'Guía interactiva paso a paso para armar una distribución de frecuencias simple en planilla de cálculo.',
    url: '/guias/excel_metodo1.pdf',
    pasosInteractivos: [
      { id: 'p1', titulo: 'Paso 1: Organizar la Matriz de Datos', descripcion: 'Abrí Excel y asegurate de tener tus datos en una sola columna. Por ejemplo, en la columna A desde A2 hacia abajo. La celda A1 debería ser el nombre de la variable (ej: "Edad").' },
      { id: 'p2', titulo: 'Paso 2: Identificar Valores Únicos', descripcion: 'En una nueva columna (ej: Columna C), escribí ordenadamente sin repetir todos los valores distintos que pueden aparecer en tus datos. Estos serán tus datos "X".' },
      { id: 'p3', titulo: 'Paso 3: Frecuencia Absoluta (CONTAR.SI)', descripcion: 'En la columna D (al lado de cada valor), escribí la fórmula: =CONTAR.SI($A$2:$A$100, C2). Esto le dice a Excel que cuente cuántas veces aparece el valor de C2 en la columna A de tus datos.' },
      { id: 'p4', titulo: 'Paso 4: Arrastrar y Sumar', descripcion: 'Arrastrá la fórmula hacia abajo para todos los valores. Luego, al final, hacé una Autosuma (=SUMA) para comprobar que el total de frecuencias coincida con tu "N" (tamaño de la muestra).' }
    ]
  },
  {
    id: 'g2',
    herramienta: 'Excel',
    titulo: 'Calcular Frecuencias con Tablas Dinámicas (Método Alternativo)',
    descripcion: 'Segunda forma de calcular frecuencias utilizando la herramienta automática de tabla dinámica.',
    url: '/guias/excel_metodo2.pdf',
    pasosInteractivos: [
      { id: 'p1', titulo: 'Paso 1: Seleccionar Datos', descripcion: 'Seleccioná toda tu columna de datos, incluyendo el título de la variable.' },
      { id: 'p2', titulo: 'Paso 2: Insertar Tabla Dinámica', descripcion: 'Andá a la pestaña "Insertar" en Excel y seleccioná "Tabla Dinámica", aceptando enviarlo a una "Nueva hoja de cálculo".' },
      { id: 'p3', titulo: 'Paso 3: Configurar Campos', descripcion: 'En el menú lateral derecho, arrastrá la variable "Edad" a la caja que dice "FIlas", y luego arrastrala de nuevo a la caja que dice "Valores".' },
      { id: 'p4', titulo: 'Paso 4: Cambiar a Recuento', descripcion: 'Asegurate de que en Valores diga "Recuento de Edad" (o "Cuenta de Edad"). Si dice "Suma", hacé clic, andá a "Configuración de campo de valor" y cambialo por "Recuento". ¡Listo!' }
    ]
  },
  {
    id: 'g3',
    herramienta: 'SPSS',
    titulo: 'Exploración inicial de SPSS',
    descripcion: 'La guía interactiva definitiva para aprender a abrir SPSS, declarar variables básicas y tirar tu primera tabla de frecuencias.',
    url: null,
    pasosInteractivos: [
      { id: 'p1', titulo: 'Paso 1: Vista de Variables', descripcion: 'Al abrir SPSS, andá a la pestaña inferior que dice "Vista de Variables". Acá no ingresamos datos de personas, sino que definimos QUÉ vamos a preguntar (Nombre, Tipo, Etiquetas y Valores).' },
      { id: 'p2', titulo: 'Paso 2: Definir Nombres y Valores', descripcion: 'Creá la fila 1 poniéndole de nombre "Sexo". En "Valores", asigná un código: Ej. 1 = Femenino, 2 = Masculino. Establecé el nivel de Medida en "Nominal".' },
      { id: 'p3', titulo: 'Paso 3: Vista de Datos', descripcion: 'Cambiá a la pestaña "Vista de Datos". Ahora sí, cada fila es un paciente y cada columna es la variable "Sexo". Ingresá los números que definiste (1 o 2) para cargar las respuestas de tu muestra.' },
      { id: 'p4', titulo: 'Paso 4: Generar Tabla de Frecuencias', descripcion: 'Andá al menú superior: Analizar -> Estadísticos Descriptivos -> Frecuencias. Seleccioná tu variable "Sexo", pasala a la derecha y dale a "Aceptar". ¡SPSS generará los resultados en una nueva ventana "Visor"!.' }
    ]
  }
];
