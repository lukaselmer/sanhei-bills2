declare namespace PDFKit {
  interface PDFDocument {
    end(): void
  }

  namespace Mixins {
    type TextOptions = Record<string, unknown>
  }
}

declare module 'pdfkit' {
  export default class PDFDocument implements PDFKit.PDFDocument {
    constructor(options: { size: 'A4' })
    end(): void
  }
  export function registerStdFonts(...fonts: StandardFont[]): void
}

declare module 'pdfkit/output' {
  export function toBlob(document: PDFKit.PDFDocument): Promise<Blob>
}

declare module 'pdfkit/standard-fonts/Helvetica' {
  const font: StandardFont
  export default font
}

declare module 'pdfkit/standard-fonts/HelveticaBold' {
  const font: StandardFont
  export default font
}

interface StandardFont {
  name: string
}
