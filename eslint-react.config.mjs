import { defineConfig } from 'eslint/config';
import eslintReact from '@eslint-react/eslint-plugin';

export default defineConfig([
	{
		files: ['**/*.jsx'],
		extends: [
			eslintReact.configs.all,
		],
		rules: {
			'@eslint-react/exhaustive-deps': 0,
			'@eslint-react/no-use-context': 0,
		},
	},
]);
