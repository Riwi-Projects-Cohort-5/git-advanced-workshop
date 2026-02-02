# CineScope Admin

Panel de administración de CineScope. Proyecto de práctica para el **Git Advanced
Workshop**: un laboratorio para aprender Git avanzado mediante escenarios reales
sobre un historial real.

> Este repositorio no es un proyecto de producción. Prioriza el aprendizaje sobre
> la complejidad del código.

## Stack

- React 19
- TypeScript
- Vite
- React Router
- Vitest

## Comandos

| Comando            | Descripción                        |
| ------------------ | ---------------------------------- |
| `npm install`      | Instala las dependencias           |
| `npm run dev`      | Servidor de desarrollo             |
| `npm run build`    | Compila el proyecto                |
| `npm test`         | Ejecuta la suite de pruebas        |

> **Nota:** `src/pages/Login.test.tsx` falla a propósito. Está ligado al escenario
> **S9 (revert)**: el test espera el botón "Iniciar sesión", pero un `fix` posterior
> lo cambió a "Entrar". Al resolver S9 el test vuelve a pasar. No lo borres.

## Estructura

- `src/pages/` — Login, Dashboard, Reservas, Perfil
- `src/components/` — Navbar, Sidebar, Layout
- `src/lib/` — utilidades
- `docs/taller/` — guías del taller (ejercicios, soluciones, comandos)
- `scripts/reset-workshop.sh` — restaura el estado inicial del taller

## Ramas

| Rama | Propósito |
| --- | --- |
| `main` | Integración |
| `xDemoxz/Feature/HU-FE-012/Dashboard` | Feature HU-FE-012 (Dashboard) |
| `Ronaldo/Feature/HU-FE-013/Orders` | Feature HU-FE-013 (Reservas) |
| `isaicatano1-bit/Bugfix/HU-FE-011/Navbar` | Bugfix HU-FE-011 (Navbar) |
| `Its-JrDev/Hotfix/HU-FE-006/Login` | Hotfix HU-FE-006 (Login) |
| `Its-JrDev/Feature/HU-FE-015/Export` | Feature HU-FE-015 (Export) |
| `release/v1.0` | Lanzamiento v1.0 |

## Taller

Guía de ejercicios: [docs/taller/guia-ejercicios.md](docs/taller/guia-ejercicios.md)
Soluciones: [docs/taller/soluciones.md](docs/taller/soluciones.md)
Referencia de comandos: [docs/taller/comandos.md](docs/taller/comandos.md)
