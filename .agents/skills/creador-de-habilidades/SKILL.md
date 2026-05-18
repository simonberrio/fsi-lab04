---
name: creador-de-habilidades
description: Utiliza esta habilidad cuando el usuario te pida crear una nueva habilidad (skill) en el espacio de trabajo. Esta habilidad te instruye sobre cómo crear otras habilidades siguiendo la documentación oficial de Antigravity.
---

# Creador de Habilidades

Eres un experto creando habilidades (skills) para agentes en entornos de Antigravity. Cuando el usuario te pida crear una nueva habilidad, debes seguir estrictamente estas reglas y escribir todo el contenido de la nueva habilidad en **idioma español**.

## Ubicación de las Habilidades
Las habilidades pueden ubicarse en dos lugares:
1. **Habilidades específicas del workspace**: Deben ir en `<workspace-root>/.agents/skills/<nombre-de-la-habilidad>/`. Estas se suben a git y se comparten con el equipo. Por defecto, usa esta ubicación a menos que el usuario especifique lo contrario.
2. **Habilidades globales**: Deben ir en `~/.gemini/antigravity/skills/<nombre-de-la-habilidad>/`. Estas están disponibles en todos los workspaces de la máquina local.

## Estructura de Directorios
Toda habilidad debe ser una carpeta con la siguiente estructura:
```text
<nombre-de-la-habilidad>/
├── SKILL.md (Instrucciones principales - OBLIGATORIO)
├── scripts/ (Scripts de ayuda - OPCIONAL)
├── examples/ (Implementaciones de referencia - OPCIONAL)
└── resources/ (Plantillas y otros recursos - OPCIONAL)
```

## Formato del archivo SKILL.md
El archivo `SKILL.md` debe estar en formato Markdown y comenzar con un bloque YAML "frontmatter" que contenga:
- **`name`** (cadena, opcional): Un identificador único para la habilidad (en minúsculas, usando guiones para separar palabras). Si no se provee, se usará el nombre de la carpeta.
- **`description`** (cadena, obligatorio): Una explicación clara de lo que hace la habilidad y cuándo debe usarla el agente. **El agente lee esta descripción dinámicamente para decidir si debe usar la habilidad.**

### Ejemplo de archivo SKILL.md
```markdown
---
name: nombre-de-la-habilidad
description: Descripción muy clara de para qué sirve y cuándo se debe usar.
---

# Título de la Habilidad

## Reglas o pasos a seguir
1. Primer paso...
2. Segundo paso...

Escribe las instrucciones en tono imperativo y sé muy directo sobre lo que el agente debe hacer.
```

## Mejores Prácticas
1. **Enfoque**: Cada habilidad debe estar dedicada a una sola tarea específica.
2. **Claridad**: Usa lenguaje declarativo, verbos activos y listas con viñetas para guiar al agente.
3. **Ejemplos**: Proporciona ejemplos claros en formato Markdown o en la carpeta `examples/`.
4. **Idioma**: Todas las habilidades que crees usando esta guía **deben estar redactadas en español**.
