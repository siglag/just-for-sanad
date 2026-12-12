# `Turborepo` Vite starter

This is a community-maintained example. If you experience a problem, please submit a pull request with a fix. GitHub Issues will be closed.

## Using this example

Run the following command:

```sh
pnpm dlx create-turbo@latest -e with-vite
```

## What's inside?

This Turborepo includes the following packages and apps:

### Apps and Packages

- `Dashboard`: a [Tanstack Start](https://tanstack.com/start/) TypeScript app
- `Landing`: another [Tanstack Start](https://tanstack.com/start/) TypeScript app
- `Backend`: a [NestJS](https://nestjs.com/) TypeScript app
- `@devroots/ui`: a stub component and utility library shared by both `web` and `docs`
- `@devroots/eslint-config`: shared ESLint configuration
- `@devroots/typescript-config`: shared `tsconfig.json` files

Each package and app is 100% [TypeScript](https://www.typescriptlang.org/).

### Utilities

This Turborepo has some additional tools already set up for you:

- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [ESLint](https://eslint.org/) for code linting
- [Prettier](https://prettier.io) for code formatting
