import { checkStatus } from '../../lib/autopay.js'

export default async function handler(req, res) {
  const { checkoutRequestId } = req.query

  try {
    const result = await checkStatus({ checkoutRequestId })
    res.status(200).json({ ...result, status: String(result.status || '').toLowerCase() })
  } catch (err) {
    console.error('BOSSXPAY status check failed:', err.message)
    res.status(502).json({ error: err.message })
  }
}