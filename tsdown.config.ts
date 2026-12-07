import { defineConfig } from 'tsdown';

export default defineConfig([
  {
    entry: {
      index: 'src/index.ts',
      errors: 'src/errors.ts',
      types: 'src/types.ts',
    },
    clean: true,
    format: 'esm',
    unbundle: true,
    minify: 'dce-only',
    fixedExtension: false,
    dts: true,
    platform: 'neutral',
    deps: {
      neverBundle: [/^node:/],
    },
    target: 'esnext',
    exports: true,
  },
  {
    entry: {
      index: 'src/index.ts',
    },
    clean: false,
    format: 'iife',
    globalName: 'ncCfdiExpresiones',
    unbundle: false,
    minify: true,
    fixedExtension: false,
    dts: false,
    platform: 'browser',
    target: 'es2022',
    deps: {
      alwaysBundle: [/.*/],
      onlyBundle: false,
    },
  },
]);
