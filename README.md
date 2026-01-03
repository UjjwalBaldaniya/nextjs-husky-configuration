This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Development Setup

This project uses ESLint, Prettier, and Husky for code quality and formatting.

### Adding ESLint

1. Install ESLint and related packages:

   ```bash
   npm install --save-dev eslint @typescript-eslint/eslint-plugin @typescript-eslint/parser eslint-config-next eslint-config-prettier eslint-plugin-prettier eslint-plugin-simple-import-sort
   ```

2. Create `eslint.config.mjs` with your configuration (see existing file for reference).

3. Add scripts to `package.json`:
   ```json
   "lint": "eslint . --max-warnings=0",
   "lint:fix": "eslint . --fix"
   ```

### Adding Prettier

1. Install Prettier:

   ```bash
   npm install --save-dev prettier
   ```

2. Create `prettier.config.js` with your formatting rules (see existing file for reference).

3. Add format script to `package.json`:
   ```json
   "format": "prettier --write ."
   ```

### Adding Husky and lint-staged

1. Install Husky and lint-staged:

   ```bash
   npm install --save-dev husky lint-staged
   ```

2. Initialize Husky:

   ```bash
   npx husky init
   ```

3. Add prepare script to `package.json`:

   ```json
   "prepare": "husky"
   ```

4. Configure lint-staged in `package.json`:

   ```json
   "lint-staged": {
     "*.{js,jsx,ts,tsx}": [
       "prettier --write",
       "eslint --fix --max-warnings=0"
     ],
     "*.{md,css,scss}": [
       "prettier --write"
     ]
   }
   ```

5. Create pre-commit hook by running:
   ```bash
   echo "npx lint-staged" > .husky/pre-commit
   chmod +x .husky/pre-commit
   ```

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
