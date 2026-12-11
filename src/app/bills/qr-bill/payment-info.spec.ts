import { BillView } from '../bill-view'
import { billVariant } from '../bill.mock'
import { paymentInfo } from './payment-info'

describe('paymentInfo', () => {
  it('uses a structured creditor address', async () => {
    const { creditor } = await paymentInfo(
      billWithAddress('Hans Muster\nMusterstrasse 12a\n8000 Zürich'),
    )

    expect(creditor).toEqual(
      jasmine.objectContaining({
        address: 'Georg-Kempf-Strasse',
        buildingNumber: '26',
        zip: '8046',
        city: 'Zürich',
      }),
    )
  })

  it('splits the debtor street and building number', async () => {
    const { debtor } = await paymentInfo(billWithAddress('Hans Muster\nMusterstrasse 12a\n8000 Zürich'))

    expect(debtor).toEqual({
      name: 'Hans Muster',
      address: 'Musterstrasse',
      buildingNumber: '12a',
      zip: '8000',
      city: 'Zürich',
      country: 'CH',
    })
  })

  it('keeps a debtor street without a building number', async () => {
    const { debtor } = await paymentInfo(billWithAddress('Muster AG\nPostfach\n8000 Zürich'))

    expect(debtor).toEqual({
      name: 'Muster AG',
      address: 'Postfach',
      zip: '8000',
      city: 'Zürich',
      country: 'CH',
    })
  })
})

function billWithAddress(address: string) {
  return new BillView(billVariant({ address }))
}
