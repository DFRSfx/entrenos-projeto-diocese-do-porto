# EntreNós — Documentação do Repositório

Este repositório reúne o código-fonte, dados e documentação do website oficial do projeto **EntreNós**, desenvolvido em Vue 3 + TypeScript com Tailwind CSS e Vite.

> **EntreNós — Encontros e workshops intergeracionais em Sermonde**
>
> Proposta concebida pelo Grupo de Jovens de Sermonde, Paróquia de Sermonde (São Pedro), para a 4.ª edição do Concurso de Ideias «Atreve-te a Sonhar!», promovido pelo Secretariado da Pastoral Social da Diocese do Porto.

## Modelo e Âmbito do Projeto

O EntreNós propõe a realização de **12 workshops intergeracionais gratuitos** ao longo de um projeto-piloto de 3 meses (4 sessões mensais), no **Centro Social de Sermonde** (cedido pela Junta de Freguesia de Sermonde, com capacidade para cerca de 80 pessoas e equipado com plataforma elevatória para plena acessibilidade).

### Distribuição Mensal das Sessões (Proposta de Referência)
- **Associação Sermonde Cultural:** 1 sessão/mês (3 no total) — Dinamização cultural, instrumentos tradicionais e dança.
- **Tenda do Encontro (Maranatha — IPSS):** 1 sessão/mês (3 no total) — Dinamização de vivências e partilha comunitária.
- **Tuna Juvenil de Sermonde:** 1 sessão/mês (3 no total) — Canções, música e ritmo comunitário.
- **Grupo de Jovens de Sermonde:** 1 sessão/mês de apoio prático ao telemóvel (3 no total, incluídas nas 12) — Desbloqueio de funções nos smartphones dos participantes.

## Entidades e Parcerias Locais Confirmadas

1. **Grupo de Jovens de Sermonde:** Entidade proponente e coordenadora da proposta (grupo informal paroquial).
2. **Junta de Freguesia de Sermonde:** Parceiro de apoio institucional (disponibiliza o Centro Social de Sermonde e colabora na divulgação pública).
3. **Associação Sermonde Cultural:** Entidade parceira dinamizadora de workshops.
4. **Tenda do Encontro (Centro de Solidariedade Cristã Maranatha — IPSS):** Entidade parceira dinamizadora de workshops.
5. **Tuna Juvenil de Sermonde:** Entidade parceira dinamizadora de workshops.

*Nota: O Centro Social de Sermonde é o local físico das atividades e não constitui uma entidade parceira autónoma.*

## Canais de Inscrição Previstos

1. Atendimento presencial no secretariado da Junta de Freguesia de Sermonde
2. Contacto telefónico da Junta de Freguesia de Sermonde
3. Junto dos dinamizadores e associações parceiras
4. Na sacristia com o Padre Albino Reis

*A participação é gratuita. A inscrição prévia é preferencial para gestão da capacidade da sala (~80 lugares), sendo permitida a comparência no próprio dia caso exista lotação disponível.*

## Salvaguardas, RGPD e Enquadramento Formal

- **Segurança Digital:** O apoio ao telemóvel é realizado com os aparelhos dos próprios idosos. É expressamente proibido pedir senhas, códigos PIN ou gerir contas bancárias. Não há aquisição de computadores ou tablets sem necessidade demonstrada.
- **Proteção de Menores:** Jovens menores de idade participam sob supervisão de adultos de referência e mediante autorização prévia por escrito dos encarregados de educação. Menores não realizam visitas domiciliárias individuais.
- **Limites de Intervenção:** Não se realizam tarefas de administração de medicação, cuidados de enfermagem ou gestão de dinheiro e compras.
- **RGPD & Seguros:** O responsável formal pelo tratamento de dados pessoais (RGPD) e a contratação de apólice de seguros de acidentes serão concluídos antes do início prático das atividades e da recolha de dados de participantes. Não se presumem seguros automáticos do edifício ou da Junta.

## Metas do Projeto-Piloto (3 Meses)

- **12** Workshops intergeracionais no total
- **120** Presenças acumuladas de referência (10 a 15 por workshop)
- **20+** Participantes únicos (com pelo menos 10 pessoas idosas)
- **5+** Idosos com participação contínua (em 3 ou mais workshops)
- **3** Oficinas mensais de apoio ao telemóvel (incluídas nas 12)
- **4** Parcerias locais articuladas (Junta + 3 associações dinamizadoras)

## Orçamento do Prémio Submetido (1.500 €)

- **700 €** — Materiais de suporte e consumíveis para workshops
- **300 €** — Recursos comuns reutilizáveis
- **150 €** — Fichas práticas, divulgação e sinalização
- **200 €** — Organização, acolhimento e segurança
- **150 €** — Imprevistos e pequenas adaptações

## Estrutura do Repositório

```
entrenos-projeto-diocese-do-porto/
├── public/
│   ├── Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf  # Proposta Oficial (8 pág., 21 secções)
│   ├── logo1-rect.png                              # Logótipo oficial EntreNós
│   ├── og-image.jpg                                # Imagem de partilha Open Graph
│   └── icons...                                    # Ícones e manifestos multi-dispositivo
├── src/
│   ├── assets/                                     # Imagens e marcas locais
│   ├── components/                                 # Componentes reutilizáveis
│   ├── data/
│   │   ├── siteContent.ts                          # Conteúdos, metas, orçamento e 21 secções
│   │   └── demoData.ts                             # Simulador dos 12 workshops
│   ├── types/                                      # Tipagem TypeScript estrita
│   └── views/                                      # Vistas das rotas
└── docs/                                           # Dossiê de apoio
```

## Desenvolvimento

```bash
# Instalação de dependências
npm install

# Servidor de desenvolvimento
npm run dev

# Verificação de tipos TypeScript
npm run type-check

# Build de produção
npm run build
```
