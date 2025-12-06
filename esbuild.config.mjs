import * as esbuild from 'esbuild'

await esbuild.build({
    entryPoints: ['src/index.ts'],
    // outdir: 'dist',
    outfile: 'dist/index.js',
    format: "esm",
    target: 'es6',
    bundle: true,
    // minify: true,
    sourcemap: true,
})