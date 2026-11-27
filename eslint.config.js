import nextConfigVitals from "eslint-config-next/core-web-vitals";
import nextConfigTs from "eslint-config-next/typescript";

/** Files that make up the staff portal (docs/ADMIN_UI.md). Portal and public files are not included. */
const STAFF_PORTAL_FILES = [
  "src/app/(admin)/**/*.tsx",
  "src/shared/components/admin/**/*.tsx",
  "src/features/Static/dashboard/components/AdminDashboard.tsx",
  "src/features/Entities/*/components/{Bookings,Donations,Donors,Events,Homestays,Members,Partners,Users}Table.tsx",
  "src/features/Entities/*/components/*FormModal.tsx",
  "src/features/Entities/*/components/*RowActions.tsx",
];

/** The shared admin primitives are the one place allowed to render the raw elements. */
const STAFF_PORTAL_PRIMITIVES = ["src/shared/components/admin/ui/**"];

const STAFF_CLASS_PATTERN =
  "/(^|\\s)(uppercase|kicker-label|animate-fade-in|hover:scale-|hover:-translate-y|group-hover:-translate-y)/";

const rawElement = (name, use) => ({
  selector: `JSXOpeningElement[name.name='${name}']`,
  message: `Use ${use} instead of a raw <${name}> in the staff portal (docs/ADMIN_UI.md).`,
});

/** Errors: the staff portal is migrated, so new code must keep to docs/ADMIN_UI.md. */
const STAFF_RULE_LEVEL = "error";

const staffPortalRules = {
  "no-restricted-syntax": [
    STAFF_RULE_LEVEL,
    rawElement("button", "Button or IconButton"),
    rawElement("table", "DataTable"),
    rawElement("select", "FormSelect"),
    rawElement("input", "FormInput"),
    rawElement("textarea", "FormTextarea"),
    {
      selector: "CallExpression[callee.name='confirm']",
      message: "Use ConfirmationDialog instead of the browser confirm box.",
    },
    {
      selector: "CallExpression[callee.object.name='window'][callee.property.name='confirm']",
      message: "Use ConfirmationDialog instead of the browser confirm box.",
    },
    {
      selector: "CallExpression[callee.property.name='toUpperCase']",
      message: "Labels are sentence case in the staff portal; use statusLabel() for statuses.",
    },
    {
      selector: "CallExpression[callee.property.name=/^toLocale(Date|Time)?String$/]",
      message:
        "Use the helpers in src/shared/lib/format.ts so dates and numbers show Cambodia time.",
    },
    {
      selector: `Literal[value=${STAFF_CLASS_PATTERN}]`,
      message: "No all-caps labels or hover motion in the staff portal (docs/ADMIN_UI.md).",
    },
    {
      selector: `TemplateElement[value.raw=${STAFF_CLASS_PATTERN}]`,
      message: "No all-caps labels or hover motion in the staff portal (docs/ADMIN_UI.md).",
    },
  ],
  "no-restricted-imports": [
    STAFF_RULE_LEVEL,
    {
      paths: [{ name: "lucide-react", message: "The staff portal uses Material Symbols icons." }],
    },
  ],
};

const eslintConfig = [
  ...nextConfigVitals,
  ...nextConfigTs,
  {
    ignores: [".next/", "out/", "build/", "dist/", ".output/", ".vinxi/", "next-env.d.ts"],
  },
  {
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_", ignoreRestSiblings: true },
      ],
      "react/no-unescaped-entities": "off",
      "@next/next/no-img-element": "off",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "react-hooks/set-state-in-effect": "off",
      "@next/next/no-html-link-for-pages": "off",
      "@next/next/no-page-custom-font": "off",
    },
  },
  {
    files: STAFF_PORTAL_FILES,
    ignores: STAFF_PORTAL_PRIMITIVES,
    rules: staffPortalRules,
  },
];

export default eslintConfig;
