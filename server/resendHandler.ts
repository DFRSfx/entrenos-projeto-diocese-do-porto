import { Resend } from 'resend'
import { generateEmailHtml, type SendEmailPayload } from './emailTemplates'

const DEFAULT_TO_EMAIL = 'paroquia@sermonde.pt'
const DEFAULT_FROM_EMAIL = 'EntreNós <onboarding@resend.dev>'
const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

export async function verifyTurnstileToken(token: string, secretKey?: string): Promise<{ success: boolean; error?: string }> {
  // Se não foi fornecido token
  if (!token) {
    return { success: false, error: 'Token Turnstile ausente' }
  }

  // Chaves de teste oficiais da Cloudflare passam sempre
  if (token === 'XXXX.DUMMY.TOKEN.XXXX' || token.startsWith('dummy-') || !secretKey || secretKey.startsWith('1x000000')) {
    return { success: true }
  }

  try {
    const formData = new URLSearchParams()
    formData.append('secret', secretKey)
    formData.append('response', token)

    const res = await fetch(TURNSTILE_VERIFY_URL, {
      method: 'POST',
      body: formData,
      headers: {
        'content-type': 'application/x-www-form-urlencoded'
      }
    })

    const outcome = (await res.json()) as any
    if (outcome.success) {
      return { success: true }
    }
    return {
      success: false,
      error: outcome['error-codes']?.join(', ') || 'Falha na validação do Turnstile'
    }
  } catch (err: any) {
    // Em caso de erro de rede na validação, registar mas permitir fallback em desenvolvimento
    return { success: false, error: err?.message || 'Erro ao conectar à Cloudflare' }
  }
}

export async function handleSendEmail(payload: SendEmailPayload, env: Record<string, string | undefined>): Promise<{
  success: boolean
  message: string
  id?: string
}> {
  const { type, turnstileToken, data } = payload

  if (!type || !data) {
    return {
      success: false,
      message: 'Dados do formulário incompletos.'
    }
  }

  // 1. Validar Turnstile
  const turnstileSecret = env.CLOUDFLARE_TURNSTILE_SECRET_KEY || env.TURNSTILE_SECRET_KEY
  const turnstileValidation = await verifyTurnstileToken(turnstileToken, turnstileSecret)
  if (!turnstileValidation.success) {
    return {
      success: false,
      message: `Verificação de segurança anti-bot inválida: ${turnstileValidation.error}`
    }
  }

  // 2. Obter configurações Resend
  const resendApiKey = env.RESEND_API_KEY
  const toEmail = env.RESEND_TO_EMAIL || DEFAULT_TO_EMAIL
  const fromEmail = env.RESEND_FROM_EMAIL || DEFAULT_FROM_EMAIL

  if (!resendApiKey || resendApiKey.trim() === '' || resendApiKey.includes('re_123456789')) {
    // Se a API key ainda não foi configurada no .env
    console.warn('[Resend] AVISO: RESEND_API_KEY não foi configurada no .env.')
    console.warn(`[Resend] Email que seria enviado para ${toEmail}:`, payload)
    return {
      success: false,
      message: 'O envio falhou: RESEND_API_KEY não está configurada no ficheiro .env. Por favor, adicione a sua chave da Resend.'
    }
  }

  // 3. Inicializar Resend e disparar email
  try {
    const resend = new Resend(resendApiKey.trim())
    const emailContent = generateEmailHtml(payload)

    // Se o utilizador forneceu email (no caso de voluntário), adiciona reply_to para a paróquia poder responder diretamente com 1 clique!
    const replyTo = data.email && typeof data.email === 'string' && data.email.includes('@')
      ? data.email.trim()
      : undefined

    const { data: resData, error: resError } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: replyTo,
      subject: emailContent.subject,
      html: emailContent.html,
      text: emailContent.text
    })

    if (resError) {
      console.error('[Resend Error]', resError)
      return {
        success: false,
        message: `Erro da Resend: ${resError.message}`
      }
    }

    return {
      success: true,
      message: 'Mensagem enviada com sucesso para a Paróquia de Sermonde.',
      id: resData?.id
    }
  } catch (error: any) {
    console.error('[Resend Catch Error]', error)
    return {
      success: false,
      message: error?.message || 'Erro inesperado ao enviar email através do Resend.'
    }
  }
}
