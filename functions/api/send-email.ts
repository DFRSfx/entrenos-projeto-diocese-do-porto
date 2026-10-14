import { handleSendEmail } from '../../server/resendHandler'

export async function onRequestPost(context: { request: Request; env: Record<string, string> }) {
  try {
    const body = await context.request.json()
    const result = await handleSendEmail(body, context.env)
    return new Response(JSON.stringify(result), {
      status: result.success ? 200 : 400,
      headers: {
        'Content-Type': 'application/json'
      }
    })
  } catch (err: any) {
    return new Response(
      JSON.stringify({
        success: false,
        message: err?.message || 'Erro interno no processamento'
      }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json'
        }
      }
    )
  }
}
