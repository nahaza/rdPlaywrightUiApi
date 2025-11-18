# I) Create new project like this

1. Run in terminal:

```
npm init
```

2. Install Playwright without browsers

```
npm init playwright@latest
```

3. Install eslint:

```
npm i -D typescript ts-node eslint typescript-eslint @eslint/js @typescript-eslint/eslint-plugin @stylistic/eslint-plugin @stylistic/eslint-plugin-ts eslint-plugin-prettier eslint-plugin-unicorn prettier globals ts-node
```

4. Put eslint.config.mjs, .prettierrc, into your base directory, cope everything from tsconfig.json to your tsconfig.json.
   You can add a script to your package.json

```
"scripts": {
  "lint": "eslint .",
}
```

**Alternatively**, just copy the content of this repo without src, tests into your project folder and run

```
npm i
```

and start coding

5. Run lint verification:

```
npx eslint .
```

# II) Run tests

1. Create account on https://new.fophelp.pro/

2. Place USER_EMAIL, USER_PASSWORD in .env or add variables on CI

3. Run tests:

```
npm test
```
