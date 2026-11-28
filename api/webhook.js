export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false })
  }

  const payment = req.body;
  
  // Log the webhook so you can see it in Vercel logs
  console.log('BossXpay webhook received:', JSON.stringify(payment))

  // Verify payment was successful
  if (payment.status === 'SUCCESS' || payment.status === 'completed') {
    // TODO: Here you would normally update your database, 
    // send an email, or trigger an SMS to the user.
    console.log(`✅ Payment of Ksh ${payment.amount} received from ${payment.phone}`)
  }

  // Always return 200 OK so BossXpay stops retrying
  res.status(200).json({ success: true })
}