// Shrinks the generated 3D contribution graph without changing how it looks.
export default {
  multipass: true,
  plugins: [
    { name: "cleanupNumericValues", params: { floatPrecision: 1 } },
    "convertTransform",
    "cleanupAttrs",
    "removeUnknownsAndDefaults",
  ],
};
