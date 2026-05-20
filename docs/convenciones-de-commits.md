# Convenciones de commits (Conventional Commits)

Este proyecto usa `@commitlint/config-conventional` para validar el formato de los mensajes de commit.

## Objetivo

Mantener un historial claro, consistente y automatizable (versionado, changelogs, revisiones, etc.).

## Formato base

```text
tipo(alcance-opcional): descripcion breve

[cuerpo opcional]

[footer(s) opcional(es)]
```

### Reglas importantes

- `tipo`: obligatorio, en minúsculas.
- `alcance`: opcional, entre paréntesis (por ejemplo `auth`, `api`, `db`).
- `descripcion`: obligatoria, breve y sin punto final.
- La cabecera debe ser corta (recomendado <= 100 caracteres).
- Si hay un cambio rompiente, usar `!` o `BREAKING CHANGE:` en el footer.

## Tipos de commit más usados

- `feat`: nueva funcionalidad.
- `fix`: corrección de bug.
- `docs`: cambios en documentación.
- `style`: formato/código sin cambiar comportamiento (espacios, comas, etc.).
- `refactor`: reestructuración sin agregar features ni arreglar bugs.
- `perf`: mejora de rendimiento.
- `test`: agregar o ajustar pruebas.
- `build`: cambios de build o dependencias de compilación.
- `ci`: cambios de CI/CD.
- `chore`: tareas de mantenimiento.
- `revert`: revierte un commit previo.

## Ejemplos válidos

```bash
git commit -m "feat(auth): agregar login con Google"
git commit -m "fix(api): corregir validacion de payload en /users"
git commit -m "docs(readme): actualizar pasos de instalacion"
git commit -m "refactor(logger): simplificar manejo de niveles"
git commit -m "test(api): cubrir caso de error 400 en createUser"
```

Con cambio rompiente:

```bash
git commit -m "feat(api)!: cambiar estructura de respuesta de /licitaciones" -m "BREAKING CHANGE: la propiedad data ahora es un objeto paginado"
```

## Ejemplos inválidos

```text
Update files
fix: Arreglé cosas.
Feature(auth): nuevo login
feat(auth) agregar login
```

Por qué fallan:

- No siguen el patrón `tipo(alcance): descripcion`.
- Tipo incorrecto o con mayúsculas.
- Descripción vaga o con punto final.

## Recomendaciones prácticas

- Escribe el commit en imperativo: `agregar`, `corregir`, `eliminar`.
- Haz commits pequeños y atómicos (un objetivo por commit).
- Si el cambio requiere contexto, agrega cuerpo con `-m` adicional.

Ejemplo con cuerpo:

```bash
git commit -m "fix(scraper): evitar timeout en reintentos" -m "Se ajusta el backoff exponencial y se aumenta el timeout máximo a 12s."
```

## Flujo sugerido con Husky + Commitlint

1. `git add ...`
2. `git commit -m "tipo(alcance): descripcion"`
3. Husky ejecuta validaciones (linters, typecheck, tests).
4. Commitlint valida el mensaje en el hook `commit-msg`.

### Hook recomendado para `commit-msg`

Archivo `.husky/commit-msg`:

```sh
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

pnpm commitlint --edit "$1"
```

Con esto, cualquier mensaje fuera de convención será rechazado antes de crear el commit.
