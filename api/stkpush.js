import { stkPush } from '../lib/autopay.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { phone, amount } = req.body || {}
  if (!phone || !amount) {
    return res.status(400).json({ error: 'phone and amount are required' })
  }

  // Format phone to 254XXXXXXXXX
  let formattedPhone = String(phone).replace(/\D/g, '')
  if (formattedPhone.startsWith('0')) formattedPhone = '254' + formattedPhone.slice(1)
  if (formattedPhone.startsWith('7') || formattedPhone.startsWith('1')) formattedPhone = '254' + formattedPhone

  try {
    const result = await stkPush({ phone: formattedPhone, amount, balanceType: 'wallet' })
    res.status(200).json(result)
  } catch (err) {
    console.error('BOSSXPAY STK push failed:', err.message)
    res.status(502).json({ error: err.message })
  }
}