importScripts("./qpdf.js");

self.onmessage = async (event) => {
  const data = event.data || {};
  const input = data.input;
  const password = data.password;
  const diagnostics = [];

  try {
    if (!(input instanceof ArrayBuffer) || input.byteLength < 8) {
      throw new Error("Invalid or empty PDF file.");
    }

    if (input.byteLength > 256 * 1024 * 1024) {
      throw new Error("PDF exceeds the 256 MB limit.");
    }

    const bytes = new Uint8Array(input);

    if (String.fromCharCode(...bytes.subarray(0, 5)) !== "%PDF-") {
      throw new Error("The selected file is not a valid PDF.");
    }

    if (typeof password !== "string" || password.length === 0) {
      throw new Error("A password is required.");
    }

    if (typeof Module !== "function") {
      throw new Error("QPDF runtime failed to load.");
    }

    const qpdf = await Module({
      noInitialRun: true,
      print: () => {},
      printErr: (message) => diagnostics.push(String(message)),
      locateFile: (path) => new URL(path, self.location.href).href
    });

    qpdf.FS.writeFile("/input.pdf", bytes);

    const exitCode = qpdf.callMain([
      "--password=" + password,
      "--decrypt",
      "/input.pdf",
      "/output.pdf"
    ]);

    if (typeof exitCode === "number" && exitCode !== 0) {
      throw new Error("QPDF exited with code " + exitCode);
    }

    const result = qpdf.FS.readFile("/output.pdf");

    if (!result || result.length < 8) {
      throw new Error("QPDF produced an empty output.");
    }

    if (String.fromCharCode(...result.subarray(0, 5)) !== "%PDF-") {
      throw new Error("QPDF did not produce a valid PDF.");
    }

    const output = result.buffer.slice(
      result.byteOffset,
      result.byteOffset + result.byteLength
    );

    self.postMessage({ success: true, output }, [output]);
  } catch (error) {
    const details = [
      error instanceof Error ? error.message : String(error || ""),
      ...diagnostics
    ].join(" ").toLowerCase();

    const wrongPassword =
      /invalid password|incorrect password|password is incorrect|invalid encryption key|invalid password or.*key/.test(details);

    self.postMessage({
      success: false,
      code: wrongPassword ? "wrong-password" : "qpdf-failed",
      error: wrongPassword
        ? "The password is incorrect."
        : "QPDF could not unlock this PDF. The file may be damaged or unsupported."
    });
  }
};
