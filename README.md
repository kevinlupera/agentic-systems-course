# Curso LangGraph JS - Agentic Systems Course

Este repositorio contiene ejemplos prácticos de implementación de agentes usando **LangGraph** en TypeScript/JavaScript.

## 📋 Tabla de Contenidos

- [Requisitos](#requisitos)
- [Instalación](#instalación)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Ejemplos](#ejemplos)
  - [01 - Calculator](#01---calculator)
  - [02 - Tool Node](#02---tool-node)
  - [03 - Parallel](#03---parallel)
- [Uso](#uso)
- [Tecnologías](#tecnologías)

## 🔧 Requisitos

- Node.js (v18 o superior)
- pnpm (o npm/yarn)
- OpenAI API Key

## 📦 Instalación

1. Clona el repositorio:
```bash
git clone <repository-url>
cd agentic-systems-course
```

2. Instala las dependencias:
```bash
pnpm install
```

3. Configura las variables de entorno:
```bash
cp .env.example .env
```

Edita el archivo `.env` y agrega tu API key de OpenAI:
```
OPENAI_API_KEY=tu_api_key_aqui
```

## 📁 Estructura del Proyecto

```
agentic-systems-course/
├── src/
│   ├── 01-calculator/      # Calculadora con herramientas LangGraph
│   ├── 02-tool-node/        # Ejemplo de ToolNode con clima
│   └── 03-parallel/         # Ejecución paralela de nodos
├── index.ts                 # Punto de entrada principal
├── package.json
└── README.md
```

## 📚 Ejemplos

### 01 - Calculator

**Ubicación:** `src/01-calculator/`

Este ejemplo implementa una calculadora inteligente usando LangGraph que puede realizar operaciones matemáticas básicas mediante herramientas (tools).

#### Características:
- ✅ **Suma** - Suma dos números
- ✅ **Resta** - Resta dos números
- ✅ **Multiplicación** - Multiplica dos números
- ✅ **División** - Divide dos números (con validación de división por cero)

#### Arquitectura:

El grafo utiliza:
- **Agent Node**: Invoca el modelo LLM con las herramientas disponibles
- **Tool Node**: Ejecuta las herramientas llamadas por el agente
- **Conditional Edge**: Decide si ejecutar herramientas o finalizar

```mermaid
graph LR
    START --> agent[Agent Node]
    agent --> router{¿Tool Calls?}
    router -->|Sí| tool[Tool Node]
    router -->|No| END
    tool --> agent
```

#### Ejemplo de uso:

```typescript
import { handler } from "./src/01-calculator/index";

await handler([
    {
        role: "user",
        content: "What is 5 plus 3 multiplied by 2?",
    },
]);
```

**Salida esperada:**
```
Init agent node
Init agent node
Init agent node
Final Answer: The result of \( 5 + 3 \times 2 \) is \( 11 \).
```

El agente respeta el orden de operaciones matemáticas correctamente.

#### Ejecutar el ejemplo:

```bash
npx ts-node src/01-calculator/test.ts
```

### 02 - Tool Node

**Ubicación:** `src/02-tool-node/`

Ejemplo de implementación de un agente que usa herramientas para obtener información del clima.

#### Características:
- Herramienta `get_weather` para consultar el clima
- Uso de `ToolNode` de LangGraph
- Manejo de mensajes con `MessagesAnnotation`

### 03 - Parallel

**Ubicación:** `src/03-parallel/`

Demuestra la ejecución paralela de nodos en LangGraph.

#### Características:
- Validación de países
- Ejecución paralela de consultas (idioma y clima)
- Uso de `Annotation.Root` para estado personalizado
- Conditional edges para flujo dinámico

## 🚀 Uso

### Ejecutar el proyecto principal:

```bash
npm start
```

### Ejecutar un ejemplo específico:

```bash
npx ts-node src/01-calculator/test.ts
npx ts-node src/02-tool-node/index.ts
npx ts-node src/03-parallel/index.ts
```

## 🛠️ Tecnologías

- **LangChain Core** (0.3.62) - Framework base para aplicaciones LLM
- **LangGraph** (0.3.6) - Orquestación de grafos de agentes
- **OpenAI** (0.5.18) - Integración con modelos GPT
- **Zod** (3.22.4) - Validación de esquemas
- **TypeScript** (5.4.2) - Lenguaje de programación
- **ts-node** (10.9.2) - Ejecución de TypeScript

## 📝 Notas

- Todos los ejemplos requieren una API key válida de OpenAI
- El modelo por defecto es `gpt-4o-mini`
- Los ejemplos usan `dotenv` para cargar variables de entorno

## 👤 Autor

**Kevin Lupera**

## 📄 Licencia

ISC
