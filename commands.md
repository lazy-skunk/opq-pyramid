## Docker Compose

```bash
docker compose build --no-cache
docker compose up --detach
docker compose stop
docker compose down --rmi all --volumes
```

## Git

```bash
git remote -v
git remote set-url origin https://lazy-skunk@github.com/lazy-skunk/opq-pyramid.git
```

## GitHub

```bash
gh repo edit --delete-branch-on-merge --enable-auto-merge
gh ruleset list
gh api -X POST repos/lazy-skunk/opq-pyramid/rulesets --input .github/protect-main.json
gh api -X PUT repos/lazy-skunk/opq-pyramid/rulesets/28285639 --input .github/protect-main.json
```

## Pre-commit

```bash
npx vp hooks status
git config --unset core.hooksPath
npx vp hooks enable
```
