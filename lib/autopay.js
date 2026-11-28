const BASE_URL = 'https://api.bossxpay.co.ke/api'

function authHeaders() {
  const secretKey = process.env.AUTOPAY_SECRET_KEY
  
  if (!secretKey) {
    throw new Error('AUTOPAY_SECRET_KEY is not set in Vercel env vars')
  }
  
  return {
    Authorization: `Bearer ${secretKey}`,
    'Content-Type': 'application/json',
    Accept: 'application/json',
  }
}

export async function stkPush({ phone, amount, balanceType }) {
  const response = await fetch(`${BASE_URL}/stk-push`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ phone, amount, balanceType }),
  })

  const data = await response.json()
  if (!response.ok || data.success === false) {
    throw new Error(data.message || 'STK push request failed')
  }
  return data
}

export async function checkStatus({ checkoutRequestId }) {
  const response = await fetch(`${BASE_URL}/check-status`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ checkout_request_id: checkoutRequestId }),
  })

  const data = await response.json()
  if (!response.ok || data.success === false) {
    throw new Error(data.message || 'Status check failed')
  }
  return data
}