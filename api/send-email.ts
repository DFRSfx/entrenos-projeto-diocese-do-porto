import { handleSendEmail } from '../server/resendHandler'

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' })
  }

  try {
    const payload = typeof req.body === 'string' ? JSON.parse(req.body) : req.body
    const result = await handleSendEmail(payload, process.env)
    return res.status(result.success ? 200 : 400).json(result)
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error?.message || 'Erro interno no servidor'
    })
  }
}
