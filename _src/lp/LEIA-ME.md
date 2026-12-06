# Fonte das páginas (fora do Lovable)
- src/landing.tsx → /imersao-processo/ (página de vendas da imersão)
- src/obrigado.tsx → /obrigado/ (obrigado GENÉRICO para todos os produtos). Link na Greenn: https://manchas.spumaacademy.com.br/obrigado/?p=<chave>. Produtos/grupos no objeto PRODUTOS; vídeo em VIDEO_ID (ou ?v=<id>).
- src/privacidade.tsx → /imersao-processo/privacidade/
- src/lib/marketing-tracking.ts → pixel, checkout e UTMs
Publicar: npm install && npx vite build; copiar dist/imersao-processo, dist/obrigado e dist/lp-assets para a raiz; commit e push.
