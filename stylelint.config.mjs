const STRICT_PROPERTIES = [
  'color',
  'background',
  'background-color',
  'border-color',
  'border-radius',
  'font-size',
  'font-family',
];

const BASE_ALLOWED_VALUES = [
  '/^var\\(--(?:ds|ion)-[a-z0-9-]+(?:,\\s*var\\(--(?:ds|ion)-[a-z0-9-]+\\))?\\)$/',
  'inherit',
  'initial',
  'unset',
  'currentColor',
  'currentcolor',
  'transparent',
  'none',
  '0',
];

/** @type {import('stylelint').Config} */
export default {
  customSyntax: 'postcss-html',
  plugins: ['stylelint-declaration-strict-value'],
  rules: {
    'scale-unlimited/declaration-strict-value': [
      STRICT_PROPERTIES,
      {
        ignoreVariables: false,
        ignoreFunctions: false,
        ignoreValues: {
          '': BASE_ALLOWED_VALUES,
        },
      },
    ],
  },
  overrides: [
    {
      // Fluid single-line hero amount scaling uses clamp() bounded by --ds-* tokens.
      files: ['src/core/components/TotalAmountCard.vue'],
      rules: {
        'scale-unlimited/declaration-strict-value': [
          STRICT_PROPERTIES,
          {
            ignoreVariables: false,
            ignoreFunctions: false,
            ignoreValues: {
              '': BASE_ALLOWED_VALUES,
              'font-size': [
                ...BASE_ALLOWED_VALUES,
                '/^clamp\\(var\\(--ds-[a-z0-9-]+\\),\\s*\\d+(?:\\.\\d+)?(?:vw|cqi),\\s*var\\(--ds-[a-z0-9-]+\\)\\)$/',
              ],
            },
          },
        ],
      },
    },
    {
      // Category avatar binds --avatar-bg / --avatar-fg dynamically from --ds-* tokens in <script>.
      files: ['src/core/components/ui/UiCategoryAvatar.vue'],
      rules: {
        'scale-unlimited/declaration-strict-value': [
          STRICT_PROPERTIES,
          {
            ignoreVariables: false,
            ignoreFunctions: false,
            ignoreValues: {
              '': BASE_ALLOWED_VALUES,
              background: [...BASE_ALLOWED_VALUES, 'var(--avatar-bg)', 'var(--avatar-fg)'],
            },
          },
        ],
      },
    },
  ],
};
