# Soluciones — Git Advanced Workshop

## S1 — Reword

```bash
git rebase -i HEAD~6            # o el hash del padre del commit a renombrar
# pick -> reword en 'test: add unit tests for math utilities'
# nuevo mensaje: test: add unit tests for math helpers
git log --oneline -6
```

## S2 — Squash

```bash
git rebase -i HEAD~5
# pick   feat: export reservations to CSV
# squash wip: add export button to reservations
# mensaje final: feat: add CSV export for reservations
git log --oneline -3
```

## S3 — Mover commits a otra rama

```bash
git checkout main
git branch -f Its-JrDev/Feature/HU-FE-015/Export main   # salva los commits
git reset --hard HEAD~2                                  # main vuelve al base
git log --oneline Its-JrDev/Feature/HU-FE-015/Export -3
```

## S4 — Reflog

```bash
git reset --hard HEAD~3        # error simulado
git reflog -8                  # localizar el hash de main@{...}
git reset --hard <hash>
```

## S5 — Merge conflict

```bash
git merge Ronaldo/Feature/HU-FE-013/Orders
# conflicto en src/pages/Reservas.tsx: conserva filtro + botón Exportar
git add src/pages/Reservas.tsx
git commit
```

## S6 — Rebase conflict

```bash
git checkout Its-JrDev/Hotfix/HU-FE-006/Login
git rebase main
# conflicto en src/pages/Login.tsx: conserva el toggle + el botón "Entrar"
git add src/pages/Login.tsx
git rebase --continue
```

## S7 — Cherry Pick

```bash
git cherry-pick <hash del commit de export>
# o el último commit de la rama directamente:
git cherry-pick Its-JrDev/Feature/HU-FE-015/Export
```

## S8 — Stash

```bash
git stash push -m "cambios en dashboard"
git stash list
git checkout xDemoxz/Feature/HU-FE-012/Dashboard
git checkout main
git stash pop
```

## S9 — Revert

```bash
git revert <hash de 'fix: rename login submit button label'>
npm test      # todo verde
```

## S10 — Tag anotado

```bash
git tag -a v1.0.1 -m "Release candidate v1.0.1" release/v1.0
git show v1.0.1
```
