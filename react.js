import {fileURLToPath} from 'node:url';

import reactPlugin from '@eslint-react/eslint-plugin';
import reactHooksPlugin from 'eslint-plugin-react-hooks';

import {ERROR, OFF, WARNING} from './constants.js';

/** @type {import('eslint').Linter.Config[]} */
const reactConfig = [
    reactPlugin.configs.recommended,
    {
        plugins: reactHooksPlugin.configs.flat.recommended.plugins,
        rules: {
            // Keep the existing Hooks rules and their rule IDs without duplicate reports.
            '@eslint-react/rules-of-hooks': OFF,
            '@eslint-react/exhaustive-deps': OFF,
            'react-hooks/rules-of-hooks': ERROR,
            'react-hooks/exhaustive-deps': WARNING,
        },
    },
    {
        files: ['**/*.jsx'],
        languageOptions: {
            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
                babelOptions: {
                    presets: [fileURLToPath(import.meta.resolve('@babel/preset-react'))],
                },
            },
        },
    },
];

export default reactConfig;
