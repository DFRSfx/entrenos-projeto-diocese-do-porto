export interface SendEmailPayload {
  type: 'request_support' | 'volunteer_signup'
  turnstileToken: string
  data: Record<string, any>
}

export function generateEmailHtml(payload: SendEmailPayload): { subject: string; html: string; text: string } {
  const isSupport = payload.type === 'request_support'
  const dateStr = new Date().toLocaleString('pt-PT', {
    timeZone: 'Europe/Lisbon',
    dateStyle: 'full',
    timeStyle: 'short'
  })

  if (isSupport) {
    const { name, phone, parish, type, helpTypes, notes } = payload.data
    const applicantTypeMap: Record<string, string> = {
      proprio: 'O próprio idoso',
      familiar: 'Familiar / Cuidador',
      vizinho: 'Vizinho ou Amigo'
    }
    const helpTypesLabels: Record<string, string> = {
      conversa: 'Companhia e conversa regular',
      digital: 'Apoio simples no telemóvel',
      passeios: 'Pequenos passeios na paróquia',
      outro: 'Outro apoio / Dúvida geral'
    }

    const helpList = Array.isArray(helpTypes) && helpTypes.length > 0
      ? helpTypes.map((k: string) => helpTypesLabels[k] || k).join(', ')
      : 'Não especificado'

    const subject = `[EntreNós] Novo Pedido de Apoio — ${name || 'Contacto Paroquial'}`

    const html = `
<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; color: #1e293b; margin: 0; padding: 24px; }
    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
    .header { background: linear-gradient(135deg, #4c1d95 0%, #7c3aed 100%); color: #ffffff; padding: 28px 24px; text-align: left; }
    .header h1 { margin: 0 0 6px; font-size: 22px; font-weight: 800; letter-spacing: -0.02em; }
    .header p { margin: 0; font-size: 13px; color: #ddd6fe; }
    .badge { display: inline-block; background: #fde047; color: #78350f; font-weight: 700; font-size: 11px; padding: 4px 10px; border-radius: 9999px; text-transform: uppercase; margin-bottom: 10px; }
    .content { padding: 24px; }
    .info-table { width: 100%; border-collapse: collapse; margin-top: 12px; }
    .info-table th { text-align: left; padding: 10px 12px; background: #f1f5f9; font-size: 12px; text-transform: uppercase; color: #475569; letter-spacing: 0.05em; width: 35%; border-bottom: 1px solid #e2e8f0; }
    .info-table td { padding: 10px 12px; font-size: 14px; color: #0f172a; border-bottom: 1px solid #e2e8f0; }
    .notes-box { background: #f8fafc; border-left: 4px solid #7c3aed; padding: 14px; margin-top: 18px; border-radius: 0 6px 6px 0; font-style: italic; color: #334155; font-size: 13px; }
    .footer { padding: 20px 24px; background: #f8fafc; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; text-align: center; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="badge">Pedido de Apoio / Proximidade</div>
      <h1>EntreNós — Apoio Comunitário</h1>
      <p>Paróquia de São Pedro de Sermonde · Diocese do Porto</p>
    </div>
    <div class="content">
      <p style="font-size: 15px; margin-top: 0; color: #0f172a;">
        Foi submetido um novo pedido de apoio comunitário através do portal <strong>projetoentrenos.pt</strong>.
      </p>

      <table class="info-table">
        <tr>
          <th>Nome</th>
          <td><strong>${name || 'Não indicado'}</strong></td>
        </tr>
        <tr>
          <th>Contacto Telefónico</th>
          <td><a href="tel:${phone}" style="color: #6d28d9; font-weight: 700; text-decoration: none;">${phone || 'Não indicado'}</a></td>
        </tr>
        <tr>
          <th>Quem solicita</th>
          <td>${applicantTypeMap[type] || type || 'Não indicado'}</td>
        </tr>
        <tr>
          <th>Freguesia</th>
          <td>${parish || 'Sermonde (Vila Nova de Gaia)'}</td>
        </tr>
        <tr>
          <th>Apoio pretendido</th>
          <td>${helpList}</td>
        </tr>
      </table>

      ${notes ? `
        <div class="notes-box">
          <strong>Notas adicionais / Localização:</strong><br>
          ${notes.replace(/\n/g, '<br>')}
        </div>
      ` : ''}

      <div style="margin-top: 24px; padding: 12px; background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 8px; font-size: 12px; color: #065f46;">
        ✓ <strong>Verificação Anti-bot Cloudflare Turnstile confirmada com sucesso.</strong>
      </div>
    </div>
    <div class="footer">
      Recebido a ${dateStr}<br>
      Este email foi gerado automaticamente a partir de <a href="https://projetoentrenos.pt" style="color: #6d28d9;">projetoentrenos.pt</a> e enviado para <strong>paroquia@sermonde.pt</strong>.
    </div>
  </div>
</body>
</html>
`

    const text = `
[EntreNós] Novo Pedido de Apoio — ${name}
Data: ${dateStr}

Nome: ${name}
Telefone: ${phone}
Quem solicita: ${applicantTypeMap[type] || type}
Freguesia: ${parish || 'Sermonde'}
Apoio pretendido: ${helpList}
Notas: ${notes || 'Nenhuma nota adicional'}

Verificação anti-bot Cloudflare Turnstile: Válida
Enviado para paroquia@sermonde.pt via projetoentrenos.pt
`

    return { subject, html, text }
  } else {
    // volunteer_signup
    const { fullName, age, phone, email, availability, interests, notes } = payload.data
    const interestsLabels: Record<string, string> = {
      conversa: 'Conversa e escuta com afeto',
      digital: 'Apoio simples no telemóvel',
      passeios: 'Pequenos passeios na freguesia',
      encontros: 'Organização de lanches comunitários'
    }

    const interestList = Array.isArray(interests) && interests.length > 0
      ? interests.map((k: string) => interestsLabels[k] || k).join(', ')
      : 'Não especificado'

    const subject = `[EntreNós] Nova Inscrição de Voluntário — ${fullName || 'Jovem Voluntário'}`

    const html = `
<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; color: #1e293b; margin: 0; padding: 24px; }
    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
    .header { background: linear-gradient(135deg, #065f46 0%, #059669 100%); color: #ffffff; padding: 28px 24px; text-align: left; }
    .header h1 { margin: 0 0 6px; font-size: 22px; font-weight: 800; letter-spacing: -0.02em; }
    .header p { margin: 0; font-size: 13px; color: #a7f3d0; }
    .badge { display: inline-block; background: #fde047; color: #78350f; font-weight: 700; font-size: 11px; padding: 4px 10px; border-radius: 9999px; text-transform: uppercase; margin-bottom: 10px; }
    .content { padding: 24px; }
    .info-table { width: 100%; border-collapse: collapse; margin-top: 12px; }
    .info-table th { text-align: left; padding: 10px 12px; background: #f1f5f9; font-size: 12px; text-transform: uppercase; color: #475569; letter-spacing: 0.05em; width: 35%; border-bottom: 1px solid #e2e8f0; }
    .info-table td { padding: 10px 12px; font-size: 14px; color: #0f172a; border-bottom: 1px solid #e2e8f0; }
    .notes-box { background: #f8fafc; border-left: 4px solid #059669; padding: 14px; margin-top: 18px; border-radius: 0 6px 6px 0; font-style: italic; color: #334155; font-size: 13px; }
    .footer { padding: 20px 24px; background: #f8fafc; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; text-align: center; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="badge">Inscrição de Voluntário</div>
      <h1>EntreNós — Grupo de Jovens</h1>
      <p>Paróquia de São Pedro de Sermonde · Diocese do Porto</p>
    </div>
    <div class="content">
      <p style="font-size: 15px; margin-top: 0; color: #0f172a;">
        Um jovem voluntário acaba de se inscrever através do portal <strong>projetoentrenos.pt</strong>.
      </p>

      <table class="info-table">
        <tr>
          <th>Nome Completo</th>
          <td><strong>${fullName || 'Não indicado'}</strong></td>
        </tr>
        <tr>
          <th>Idade</th>
          <td>${age ? `${age} anos` : 'Não indicada'}</td>
        </tr>
        <tr>
          <th>Telemóvel</th>
          <td><a href="tel:${phone}" style="color: #059669; font-weight: 700; text-decoration: none;">${phone || 'Não indicado'}</a></td>
        </tr>
        <tr>
          <th>Email</th>
          <td>${email ? `<a href="mailto:${email}" style="color: #059669; text-decoration: none;">${email}</a>` : 'Não indicado'}</td>
        </tr>
        <tr>
          <th>Disponibilidade</th>
          <td>${availability || 'Fins de semana'}</td>
        </tr>
        <tr>
          <th>Áreas de Interesse</th>
          <td>${interestList}</td>
        </tr>
      </table>

      ${notes ? `
        <div class="notes-box">
          <strong>Mensagem / Notas do voluntário:</strong><br>
          ${notes.replace(/\n/g, '<br>')}
        </div>
      ` : ''}

      <div style="margin-top: 24px; padding: 12px; background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 8px; font-size: 12px; color: #065f46;">
        ✓ <strong>Verificação Anti-bot Cloudflare Turnstile confirmada com sucesso.</strong>
      </div>
    </div>
    <div class="footer">
      Recebido a ${dateStr}<br>
      Este email foi gerado automaticamente a partir de <a href="https://projetoentrenos.pt" style="color: #059669;">projetoentrenos.pt</a> e enviado para <strong>paroquia@sermonde.pt</strong>.
    </div>
  </div>
</body>
</html>
`

    const text = `
[EntreNós] Nova Inscrição de Voluntário — ${fullName}
Data: ${dateStr}

Nome Completo: ${fullName}
Idade: ${age} anos
Telemóvel: ${phone}
Email: ${email || 'Não indicado'}
Disponibilidade: ${availability || 'Fins de semana'}
Áreas de Interesse: ${interestList}
Notas: ${notes || 'Nenhuma nota adicional'}

Verificação anti-bot Cloudflare Turnstile: Válida
Enviado para paroquia@sermonde.pt via projetoentrenos.pt
`

    return { subject, html, text }
  }
}
