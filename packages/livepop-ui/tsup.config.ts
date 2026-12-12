import { defineConfig } from 'tsup';

export default defineConfig([
  {
    entry: { index: 'src/index.ts' },
    format: ['esm', 'cjs'],
    dts: true,
    sourcemap: true,
    clean: true,
    external: ['react', 'react-dom', 'react/jsx-runtime'],
  },
  {
    entry: { icons: 'src/icons-all/index.tsx' },
    format: ['esm', 'cjs'],
    dts: true,
    clean: false,
    treeshake: true,
    external: ['react', 'react-dom', 'react/jsx-runtime'],
  },
  {
    entry: { tokens: 'src/tokens.ts' },
    format: ['esm'],
    dts: true,
    clean: false,
  },
]);
