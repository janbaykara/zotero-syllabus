/* eslint-disable @typescript-eslint/no-empty-object-type */
/// <reference types="preact" />

// Global JSX namespace backed by Preact's types (JSX compiles through the
// automatic runtime, `jsxImportSource: "preact"` in tsconfig.json)

declare global {
  namespace JSX {
    interface IntrinsicElements extends preact.JSX.IntrinsicElements {}
    interface Element extends preact.JSX.Element {}
    interface ElementClass extends preact.JSX.ElementClass {}
    interface ElementAttributesProperty
      extends preact.JSX.ElementAttributesProperty {}
    interface ElementChildrenAttribute
      extends preact.JSX.ElementChildrenAttribute {}
  }
}

export {};
