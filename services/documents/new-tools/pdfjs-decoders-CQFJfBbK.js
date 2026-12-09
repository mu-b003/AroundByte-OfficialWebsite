function a(e) {
  return async (o) => {
    if (!Object.hasOwn(e, o)) throw Error(`No bundled decoder for ${o}`);
    let { default: r } = await e[o]();
    return r;
  };
}
const t = a({ "jbig2.wasm": () => import("./pdfjs-jbig2-CMIzX1RC.js"), "jbig2_nowasm_fallback.js": () => import("./pdfjs-jbig2_nowasm_fallback-V89pXd71.js"), "openjpeg.wasm": () => import("./pdfjs-openjpeg-C8w4iYOg.js"), "openjpeg_nowasm_fallback.js": () => import("./pdfjs-openjpeg_nowasm_fallback-hh6O3TUw.js") });
export {
  t as loadDecoder
};
