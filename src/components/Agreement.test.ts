import { describe, expect, it } from 'vitest'
import { agreementExample } from './Agreement'

describe('the 100-answer teaching example', () => {
  it('keeps 90 agreements while changing the overlap in rejections', () => {
    expect(agreementExample(50)).toEqual({
      accepted: 45,
      rejected: 45,
      kappa: '0.800',
    })
    expect(agreementExample(95)).toEqual({
      accepted: 90,
      rejected: 0,
      kappa: '−0.053',
    })
  })
})
