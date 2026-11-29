import { describe, it } from "node:test";
import { RuleTester } from "vite-plus/lint/plugins-dev";

import { routeComponentName } from "./route-component-name.ts";

RuleTester.describe = (text, fn) => {
  void describe(text, fn);
};
RuleTester.it = (text, fn) => {
  void it(text, fn);
};

const ruleTester = new RuleTester({ languageOptions: { parserOptions: { lang: "tsx" } } });

ruleTester.run("route-component-name", routeComponentName, {
  valid: [
    'export const Route = createFileRoute("/")({ component: Page });',
    'export const Route = createFileRoute("/")({ component: Layout });',
    "const options = { component: Members };"
  ],
  invalid: [
    {
      code: 'export const Route = createFileRoute("/")({ component: Members });',
      errors: [{ messageId: "renameComponent" }]
    }
  ]
});
