import { BillView } from '../bill-view'
import { billVariant } from '../bill.mock'
import { pdfBill } from './pdf-bill-service'

describe('pdfBill', () => {
  it('renders the QR bill as a PDF', async () => {
    const bill = new BillView(billVariant({ address: 'Hans Muster\nMusterstrasse 12a\n8000 Zürich' }))

    const pdf = await pdfBill(bill)

    expect(pdf.type).toEqual('application/pdf')
    expect(await pdfHeader(pdf)).toEqual('%PDF-')
  })
})

function pdfHeader(pdf: Blob) {
  return pdf.slice(0, 5).text()
}
