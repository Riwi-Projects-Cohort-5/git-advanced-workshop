# Referencia de comandos — Git Advanced Workshop

## Rebase interactivo

- `git rebase -i <base>` — abre el editor para reordenar/renombrar/squash commits
- Acciones: `pick`, `reword`, `squash`, `fixup`, `drop`
- `git rebase --abort` — cancela el rebase
- `git rebase --continue` — continúa tras resolver conflictos

## Reset y reflog

- `git reset --hard <ref>` / `--soft` / `--mixed`
- `git reflog` — historial de movimientos de refs
- `git reset --hard <hash>` — recuperar tras un reset erróneo

## Ramas

- `git branch` / `git branch -a`
- `git branch -f <rama> <ref>` — mueve una rama a otro commit
- `git branch -D <rama>` — borra sin comprobar merge
- `git checkout -b <rama>` — crea la rama y cambia a ella

## Merge y conflictos

- `git merge <rama>` / `git merge --abort`
- `git status` — archivos en conflicto
- Marcadores: `<<<<<<<`, `=======`, `>>>>>>>`
- Resolver, luego `git add <archivo>` y `git commit`

## Cherry Pick

- `git cherry-pick <hash>` — aplica un commit sobre la rama actual
- `git cherry-pick --abort`

## Stash

- `git stash` / `git stash push -m "mensaje"`
- `git stash list`
- `git stash pop` / `git stash apply` / `git stash drop`

## Revert

- `git revert <hash>` — crea un commit que invierte los cambios
- `git revert --abort`

## Tags

- `git tag` / `git tag -n1`
- `git tag -a <nombre> -m "mensaje" <ref>` — tag anotado
- `git tag -d <nombre>` — borra un tag
- `git show <tag>` — detalle del tag

## Restauración del taller

- `./scripts/reset-workshop.sh` — restaura ramas, tags y `main` al estado inicial
