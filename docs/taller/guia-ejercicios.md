# Guía de Ejercicios — Git Advanced Workshop

> Antes de cada escenario: si ya modificaste el historial, restaura el estado
> inicial con `./scripts/reset-workshop.sh`. Cada escenario asume el estado inicial.

Los commits del taller siguen **Conventional Commits**.

## S1 — Reword con Interactive Rebase

**Objetivo:** renombrar el mensaje de un commit sin cambiar su contenido.

- [ ] `git log --oneline -6` para localizar `test: add unit tests for math utilities`
- [ ] `git rebase -i <hash-del-padre>` (o `HEAD~6`)
- [ ] Cambia `pick` a `reword` en ese commit
- [ ] Guarda y escribe el nuevo mensaje, p. ej. `test: add unit tests for math helpers`
- [ ] Verifica con `git log --oneline -6`

**Resultado esperado:** cambió el mensaje; el contenido del commit es idéntico.

## S2 — Squash de varios commits

**Objetivo:** unir los dos commits de export en uno solo.

- [ ] `git log --oneline -5` (debes ver `feat: export reservations to CSV` y `wip: add export button to reservations`)
- [ ] `git rebase -i HEAD~5`
- [ ] Deja `pick` en el primero; cambia `pick` a `squash` en el segundo
- [ ] Guarda y edita el mensaje final, p. ej. `feat: add CSV export for reservations`
- [ ] Verifica con `git log --oneline -3`

**Resultado esperado:** un solo commit de export en lugar de dos.

## S3 — Mover commits a otra rama

**Objetivo:** sacar de `main` los commits de export cometidos por error y dejarlos en
`Its-JrDev/Feature/HU-FE-015/Export`.

- [ ] `git log --oneline -4` (main tiene los 2 commits de export encima)
- [ ] En `main`: `git branch -f Its-JrDev/Feature/HU-FE-015/Export main`
- [ ] `git reset --hard HEAD~2`
- [ ] Verifica con `git log --oneline Its-JrDev/Feature/HU-FE-015/Export -3` y `git log --oneline -2`

**Resultado esperado:** `main` ya no contiene los commits de export; la rama de export sí.

## S4 — Reset + recuperación con reflog

**Objetivo:** simular un reset destructivo y recuperar los commits con `git reflog`.

- [ ] `git reset --hard HEAD~3` (simula el error)
- [ ] `git log --oneline -2` (los commits "desaparecieron")
- [ ] `git reflog -8` para localizar el hash anterior
- [ ] `git reset --hard <hash>`
- [ ] Verifica que `main` quedó como estaba

**Resultado esperado:** commits recuperados sin ayuda externa.

## S5 — Merge conflict

**Objetivo:** fusionar la rama de Reservas y resolver el conflicto en `Reservas.tsx`.

- [ ] En `main`: `git merge Ronaldo/Feature/HU-FE-013/Orders`
- [ ] Confirma el conflicto en `src/pages/Reservas.tsx`
- [ ] Abre el archivo y conserva ambas funcionalidades (filtro + exportar)
- [ ] `git add src/pages/Reservas.tsx`
- [ ] `git commit` (mensaje de merge)
- [ ] `npm run build` y `npm test`

**Resultado esperado:** merge completado; un solo test fallando (S9, a propósito).

## S6 — Rebase conflict

**Objetivo:** rebasar el hotfix de Login sobre `main` y resolver el conflicto.

- [ ] `git checkout Its-JrDev/Hotfix/HU-FE-006/Login`
- [ ] `git rebase main`
- [ ] Resuelve el conflicto en `src/pages/Login.tsx` (conserva el toggle y el botón "Entrar")
- [ ] `git add src/pages/Login.tsx` y `git rebase --continue`
- [ ] Verifica el historial: los commits del hotfix quedaron sobre el tip de main

**Resultado esperado:** hotfix aplicado sobre el último estado de main, sin conflictos.

## S7 — Cherry Pick

**Objetivo:** traer a `main` el commit del botón de export sin fusionar la rama.

- [ ] `git log --oneline Its-JrDev/Feature/HU-FE-015/Export -3`
- [ ] En `main`: `git cherry-pick <hash-del-commit-de-export>`
- [ ] Verifica con `git log --oneline -3`

**Resultado esperado:** el commit se aplicó con un hash nuevo sobre main.

## S8 — Stash

**Objetivo:** guardar cambios sin commitear, cambiar de rama y recuperarlos.

- [ ] Modifica `src/pages/Dashboard.tsx` (cualquier texto)
- [ ] `git stash push -m "cambios en dashboard"`
- [ ] `git status` (debe estar limpio)
- [ ] Cambia de rama y vuelve: `git checkout xDemoxz/Feature/HU-FE-012/Dashboard` y `git checkout main`
- [ ] `git stash pop`
- [ ] Verifica que tu cambio volvió

**Resultado esperado:** los cambios viajaron contigo sin commits intermedios.

## S9 — Revert

**Objetivo:** deshacer un commit sin borrar historial (el test de Login vuelve a pasar).

- [ ] `npm test` (falla el test de Login)
- [ ] `git log --oneline -6` (localizar `fix: rename login submit button label`)
- [ ] `git revert <hash-del-commit>`
- [ ] `npm test` (debe pasar todo)

**Resultado esperado:** se creó un commit que invierte el anterior; el test pasa.

## S10 — Tag anotado

**Objetivo:** crear un tag anotado sobre el release.

- [ ] `git tag -n1` (ver tags existentes)
- [ ] `git log --oneline release/v1.0 -3`
- [ ] `git tag -a v1.0.1 -m "Release candidate v1.0.1" release/v1.0`
- [ ] `git show v1.0.1` (autor, fecha y mensaje del tag)
- [ ] Compara con `git show v1.0.0` (tag anotado)

**Resultado esperado:** tag anotado `v1.0.1` apuntando al tip de `release/v1.0`.
