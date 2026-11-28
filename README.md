# Simulador CBS

Site estático da CBS (Contribuição sobre Bens e Serviços) para [simuladorcbs.com.br](https://simuladorcbs.com.br). A conta roda no navegador. Não há backend nem banco.

## Como rodar

```bash
npm install
npm test
npm run dev
npm run build
```

O build gera a pasta `out/`, pronta para a Vercel.

## Alíquota de referência

A referência cheia da CBS ainda não foi fixada por resolução do Senado. O valor usado no site inteiro está em `src/lib/tax-config.ts`, no campo `cbsReferenceRate`.

Padrão desta versão, em 28/11/2026:

- 2026: 0,9%, alíquota de lei (LC 214/2025, art. 346).
- Referência estimada: 11,3%, cálculo do TCU de 28/10/2026, pendente de resolução do Senado (art. 349).
- 2027 e 2028: referência menos 0,1 ponto percentual (art. 347). Com 11,3%, fica 11,2%.
- PIS/Cofins de comparação: 3,65% cumulativo e 9,25% não cumulativo.

A estimativa do Ministério da Fazenda de julho de 2024 (8,8%) fica no mesmo arquivo só como contexto e não entra na conta.

## O que a v1 não calcula

IBS, ICMS, ISS, IPI, Imposto Seletivo, créditos, DAS do Simples e regimes específicos. Anúncios e o formulário de leads para contadores estão no código, desligados, em `src/lib/features.ts`.
