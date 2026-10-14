export interface SendSupportData {
  name: string
  phone: string
  parish: string
  type: string
  helpTypes: string[]
  notes: string
}

export interface SendVolunteerData {
  fullName: string
  age: string | number
  phone: string
  email?: string
  availability: string
  interests: string[]
  notes: string
}

export type EmailPayload =
  | {
      type: 'request_support'
      turnstileToken: string
      data: SendSupportData
    }
  | {
      type: 'volunteer_signup'
      turnstileToken: string
      data: SendVolunteerData
    }

export async function sendEmailNotification(payload: EmailPayload): Promise<{
  success: boolean
  message: string
}> {
  try {
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })

    const result = await response.json().catch(() => null)

    if (!response.ok) {
      return {
        success: false,
        message:
          result?.message ||
          `Falha no envio (Código ${response.status}). Verifique a sua chave RESEND_API_KEY no .env.`
      }
    }

    if (result && result.success === false) {
      return {
        success: false,
        message: result.message || 'Ocorreu um erro no processamento do envio.'
      }
    }

    return {
      success: true,
      message: result?.message || 'Email enviado com sucesso para a Paróquia de Sermonde!'
    }
  } catch (error: any) {
    return {
      success: false,
      message:
        error?.message ||
        'Não foi possível ligar ao serviço de envio de email. Verifique a sua ligação de rede ou a configuração do servidor.'
    }
  }
}
