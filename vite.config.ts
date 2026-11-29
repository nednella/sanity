// oxlint-disable max-lines -- every lint and format setting in one file
import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    printWidth: 120,
    tabWidth: 2,
    semi: true,
    singleQuote: false,
    jsxSingleQuote: false,
    trailingComma: "none",
    bracketSpacing: true,
    singleAttributePerLine: true,
    sortImports: {
      customGroups: [
        {
          groupName: "sanity",
          elementNamePattern: ["@sanity/**"]
        },
        {
          groupName: "server-alias",
          elementNamePattern: ["@config", "@db/**"]
        }
      ],
      groups: [["builtin", "external"], "sanity", "server-alias", "internal", ["parent", "sibling", "index"]],
      internalPattern: ["@/"],
      sortSideEffects: true
    },
    sortPackageJson: false,
    sortTailwindcss: {
      preserveWhitespace: true,
      stylesheet: "./apps/web/src/main.css"
    },
    ignorePatterns: [
      ".claude/skills",
      "apps/plugin/build",
      "apps/server/db/migrations",
      "apps/server/openapi.json",
      "apps/web/src/routeTree.gen.ts",
      "bun.lock",
      "dist",
      "packages/api/src/v1.d.ts"
    ]
  },
  lint: {
    plugins: ["import", "oxc", "promise", "typescript", "unicorn"],
    jsPlugins: [
      "@sanity/lint",
      "@stylistic/eslint-plugin",
      "eslint-plugin-perfectionist",
      {
        name: "vite-plus",
        specifier: "vite-plus/oxlint-plugin"
      }
    ],
    categories: {
      correctness: "error",
      pedantic: "error",
      perf: "error",
      restriction: "error",
      style: "error",
      suspicious: "error"
    },
    env: {
      builtin: true,
      es2026: true,
      node: true
    },
    settings: {
      "better-tailwindcss": {
        cwd: "apps/web",
        entryPoint: "src/main.css"
      }
    },
    ignorePatterns: [
      ".claude/skills/**",
      "**/*.js",
      "**/dist",
      "apps/web/src/routeTree.gen.ts",
      "packages/api/src/v1.d.ts"
    ],
    rules: {
      "@stylistic/max-len": [
        "error",
        {
          code: 120,
          comments: 80,
          ignoreRegExpLiterals: true,
          ignoreStrings: true,
          ignoreTemplateLiterals: true,
          ignoreUrls: true
        }
      ],
      "@stylistic/spaced-comment": ["error", "always"],
      "capitalized-comments": [
        "error",
        "always",
        {
          ignoreConsecutiveComments: true
        }
      ],
      curly: ["error", "multi-line"],
      "default-case": "off",
      eqeqeq: [
        "error",
        "always",
        {
          null: "ignore"
        }
      ],
      "func-style": ["error", "declaration"],
      "id-length": "off",
      "import/consistent-type-specifier-style": "off",
      "import/exports-last": "off",
      "import/group-exports": "off",
      "import/max-dependencies": "off",
      "import/no-cycle": "off",
      "import/no-duplicates": [
        "error",
        {
          preferInline: true
        }
      ],
      "import/no-named-export": "off",
      "import/no-namespace": "off",
      "import/no-nodejs-modules": "off",
      "import/no-unassigned-import": "off",
      "import/prefer-default-export": "off",
      "import/unambiguous": "off",
      "max-lines": [
        "error",
        {
          skipBlankLines: true,
          skipComments: true
        }
      ],
      "max-lines-per-function": [
        "error",
        {
          max: 70,
          skipBlankLines: true,
          skipComments: true
        }
      ],
      "max-params": [
        "error",
        {
          max: 4
        }
      ],
      "max-statements": [
        "error",
        {
          max: 12
        }
      ],
      "new-cap": [
        "error",
        {
          capIsNewExceptions: ["Fastify"]
        }
      ],
      "no-await-in-loop": "off",
      "no-continue": "off",
      "no-eq-null": "off",
      "no-magic-numbers": "off",
      "no-plusplus": [
        "error",
        {
          allowForLoopAfterthoughts: true
        }
      ],
      "no-redeclare": "off",
      "no-shadow": [
        "error",
        {
          allow: ["_"]
        }
      ],
      "no-ternary": "off",
      "no-undefined": "off",
      "no-underscore-dangle": [
        "error",
        {
          allow: ["_zod"]
        }
      ],
      "no-unused-expressions": [
        "error",
        {
          allowShortCircuit: false,
          allowTaggedTemplates: false,
          allowTernary: false
        }
      ],
      "no-use-before-define": "off",
      "no-useless-assignment": "error",
      "no-void": ["error", { allowAsStatement: true }],
      "one-var": "off",
      "oxc/no-async-await": "off",
      "oxc/no-map-spread": "off",
      "oxc/no-optional-chaining": "off",
      "oxc/no-rest-spread-properties": "off",
      "perfectionist/sort-object-types": [
        "error",
        {
          partitionByComment: true,
          type: "natural"
        }
      ],
      "perfectionist/sort-union-types": [
        "error",
        {
          groups: ["unknown", "nullish"],
          type: "natural"
        }
      ],
      "prefer-const": [
        "error",
        {
          destructuring: "any",
          ignoreReadBeforeAssign: false
        }
      ],
      "promise/prefer-await-to-callbacks": "off",
      "require-await": "off",
      "sanity/exports-first": "error",
      "sanity/object-function-types": "error",
      "sanity/type-above-first-use": "error",
      "sort-imports": [
        "error",
        {
          ignoreDeclarationSort: true
        }
      ],
      "sort-keys": "off",
      "typescript/consistent-return": "off",
      "typescript/consistent-type-definitions": "off",
      "typescript/explicit-function-return-type": "off",
      "typescript/explicit-member-accessibility": [
        "error",
        {
          accessibility: "no-public"
        }
      ],
      "typescript/explicit-module-boundary-types": "off",
      "typescript/no-confusing-void-expression": ["error", { ignoreArrowShorthand: true }],
      "typescript/no-inferrable-types": "off",
      "typescript/no-non-null-assertion": "off",
      "typescript/only-throw-error": [
        "error",
        {
          allow: [
            {
              from: "package",
              name: ["NotFoundError", "Redirect"],
              package: "@tanstack/router-core"
            }
          ]
        }
      ],
      "typescript/prefer-function-type": "off",
      "typescript/prefer-nullish-coalescing": [
        "error",
        {
          ignoreBooleanCoercion: true,
          ignorePrimitives: {
            boolean: true,
            number: true,
            string: true
          }
        }
      ],
      "typescript/prefer-readonly-parameter-types": "off",
      "typescript/require-await": "off",
      "typescript/strict-boolean-expressions": ["error", { allowNullableBoolean: true, allowNullableString: true }],
      "unicorn/max-nested-calls": [
        "error",
        {
          max: 4
        }
      ],
      "unicorn/no-null": "off",
      "unicorn/no-useless-iterator-to-array": "error",
      "unicorn/no-useless-undefined": [
        "error",
        {
          checkArguments: false
        }
      ],
      "unicorn/number-literal-case": "off",
      "vite-plus/prefer-vite-plus-imports": "error"
    },
    overrides: [
      // Allow default exports for config files and packages
      {
        files: ["**/*.config.ts", "packages/lint/**/index.ts"],
        rules: {
          "import/no-default-export": "off"
        }
      },
      // Node
      {
        files: ["apps/bot/**/*.ts", "apps/server/**/*.ts"],
        plugins: ["node"],
        rules: {
          "node/no-process-env": "off",
          "node/no-top-level-await": "off"
        }
      },
      // Test suites and one-off scripts run long
      {
        files: ["**/*.test.ts", "apps/server/scripts/**/*.ts"],
        rules: {
          "max-lines-per-function": "off",
          "max-statements": "off"
        }
      },
      // Test doubles stand in for real objects
      {
        files: ["**/*.test.ts"],
        rules: {
          "typescript/no-unsafe-type-assertion": "off"
        }
      },
      // Scripts report to the terminal
      {
        files: ["apps/server/scripts/**/*.ts"],
        rules: {
          "no-console": "off"
        }
      },
      // React
      {
        env: {
          browser: true
        },
        files: ["apps/web/**/*.{ts,tsx}"],
        jsPlugins: ["eslint-plugin-better-tailwindcss"],
        plugins: ["react"],
        rules: {
          "better-tailwindcss/enforce-canonical-classes": "error",
          "better-tailwindcss/enforce-consistent-important-position": "error",
          "better-tailwindcss/enforce-consistent-line-wrapping": [
            "error",
            {
              printWidth: 120,
              strictness: "loose"
            }
          ],
          "better-tailwindcss/enforce-consistent-variable-syntax": "error",
          "better-tailwindcss/enforce-consistent-variant-order": "error",
          "better-tailwindcss/no-concatenated-classes": "error",
          "better-tailwindcss/no-conflicting-classes": "error",
          "better-tailwindcss/no-deprecated-classes": "error",
          "better-tailwindcss/no-duplicate-classes": "error",
          "better-tailwindcss/no-unknown-classes": "error",
          "better-tailwindcss/no-unnecessary-whitespace": "error",
          "perfectionist/sort-jsx-props": [
            "error",
            {
              type: "natural"
            }
          ],
          "react/forbid-component-props": "off",
          "react/jsx-curly-brace-presence": [
            "error",
            {
              children: "never",
              props: "never"
            }
          ],
          "react/jsx-filename-extension": [
            "error",
            {
              extensions: [".tsx"]
            }
          ],
          "react/jsx-handler-names": "off",
          "react/jsx-max-depth": [
            "error",
            {
              max: 5
            }
          ],
          "react/jsx-no-constructed-context-values": "off",
          "react/jsx-no-literals": "off",
          "react/jsx-props-no-spreading": "off",
          "react/no-multi-comp": "off",
          "react/no-object-type-as-default-prop": "off",
          "react/only-export-components": [
            "error",
            {
              allowConstantExport: true
            }
          ],
          "react/react-in-jsx-scope": "off"
        }
      },
      // Shadcn components stay as long as the registry writes them
      {
        files: ["apps/web/src/lib/ui/dropdown-menu.tsx", "apps/web/src/lib/ui/sidebar.tsx"],
        rules: {
          "max-lines": "off",
          "max-lines-per-function": "off"
        }
      },
      // TanStack Router
      {
        files: ["apps/web/src/routes/**/*.tsx"],
        plugins: ["react"],
        rules: {
          "react/only-export-components": "off",
          "sanity/route-component-name": "error"
        }
      }
    ],
    options: {
      typeAware: true,
      typeCheck: true
    }
  },
  staged: {
    "*.{ts,tsx}": ["vp lint --fix --no-error-on-unmatched-pattern", "vp fmt --no-error-on-unmatched-pattern"],
    "!(*.ts|*.tsx)": "vp fmt --no-error-on-unmatched-pattern",
    "packages/lint/**/*.{js,ts}": "node --test packages/lint/"
  }
});
