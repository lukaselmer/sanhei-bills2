import { saveAs } from 'file-saver'
import PDFDocument, { registerStdFonts } from 'pdfkit'
import { toBlob } from 'pdfkit/output'
import Helvetica from 'pdfkit/standard-fonts/Helvetica'
import HelveticaBold from 'pdfkit/standard-fonts/HelveticaBold'
import { SwissQRBill } from 'swissqrbill/pdf'
import { paymentInfo } from './payment-info'
import { BillView } from '../../bills/bill-view'
import { toFilename } from '../../utils/string'

export async function generatePDFBill(bill: BillView): Promise<void> {
  saveAs(await pdfBill(bill), toFilename(`Rechnung ${bill.uid}`), { autoBom: true })
}

export async function pdfBill(bill: BillView): Promise<Blob> {
  registerStdFonts(Helvetica, HelveticaBold)
  const pdf = new PDFDocument({ size: 'A4' })
  new SwissQRBill(await paymentInfo(bill)).attachTo(pdf)
  const blob = toBlob(pdf)
  pdf.end()
  return blob
}
