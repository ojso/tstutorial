import typescript from '@rollup/plugin-typescript';

export default {
    input: 'src/greeter.ts',
    output: {
        file: 'dist/bundle.js',
        format: 'esm',
    },
    plugins: [
        typescript({
            sourceMap: false,
        }),
    ]
};