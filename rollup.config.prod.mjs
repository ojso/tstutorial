import typescript from '@rollup/plugin-typescript';
import terser from '@rollup/plugin-terser';
import html from '@rollup/plugin-html';

export default {
	input: 'src/greeter.ts',
	output: {
		file: 'dist/bundle.min.js',
		format: 'esm',
        plugins:[terser()]
	},
    plugins: [
        typescript({
            sourceMap: false,
        }),
        html()
      ]
};