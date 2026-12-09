// @ts-check
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig({
    files: ['**/*.ts', '**/*.tsx'],
    extends: [tseslint.configs.recommended],
    languageOptions: {
        parserOptions: {
            projectService: true,
            ecmaVersion: 'latest',
            sourceType: 'module'
        }
    },
    rules: {
        '@typescript-eslint/no-shadow': 'error',
        '@typescript-eslint/no-restricted-imports': [
            'error',
            {
                name: 'react-redux',
                importNames: ['useSelector', 'useDispatch', 'createSlice'],
                message: 'Use typed hooks `useAppDispatch` and `useAppSelector` instead.'
            }
        ]
    }
});
