// https://docs.expo.dev/guides/using-eslint/
const js = require('@eslint/js');
const reactPlugin = require('eslint-plugin-react');
const reactNative = require('eslint-plugin-react-native');
const reactHooks = require('eslint-plugin-react-hooks');
const jsxA11y = require('eslint-plugin-jsx-a11y');
const globals = require('globals');
const prettierConfig = require('eslint-config-prettier');


const config = [
  js.configs.recommended, // Reglas recomendadas de JavaScript
  {
    files: ['**/*.js', '**/*.jsx', '**/*.ts', '**/*.tsx'], // Aplicar a estos archivos
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
        // Añadir globales específicos de React Native
        __DEV__: 'readonly',
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    plugins: {
      react: reactPlugin,
      'react-native': reactNative,
      'react-hooks': reactHooks,
      'jsx-a11y': jsxA11y,
    },
    settings: {
      react: {
        version: 'detect', // Detecta automáticamente la versión de React
      },
    },
    rules: {
      // Reglas recomendadas de React
      ...reactPlugin.configs.recommended.rules,
      
      // Reglas específicas de React
      'react/react-in-jsx-scope': 'off', // No es necesario en React 17+
      'react/jsx-uses-react': 'off', // No es necesario en React 17+
      
      // Reglas específicas de React Native
      'react-native/no-unused-styles': 'warn',
      'react-native/no-inline-styles': 'warn',
      
      // Reglas de React Hooks
      ...reactHooks.configs.recommended.rules,
      
      // Otras reglas personalizadas
      'no-unused-vars': 'warn',
      'no-undef': 'warn',
    },
  },
  // Prettier debe ir al final para desactivar reglas conflictivas
  prettierConfig,
];

module.exports = config;
