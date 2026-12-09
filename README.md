# Pipoupay — landing page institucional

Site estático responsivo em português, sem dependências de instalação. Os arquivos publicados ficam em `dist/`.

## Prévia local

Execute `npm run dev` e abra http://localhost:4173. Também é possível abrir `dist/index.html` diretamente no navegador.

## Validação

Execute `npm run check` para validar a sintaxe do JavaScript.

## Experiência

Identidade ameixa escura (#2A0E2C), preto e amarelo (#FFC400), com tipografia Raleway local, pantera e seis agentes. Os arquivos de marca e personagens foram reutilizados do projeto local Pipoupay, correspondendo às referências fornecidas em 09/12/2026. A licença da fonte está em `dist/assets/fonts/OFL.txt`.

A página apresenta inteligência financeira por conversa, gastos, agenda e metas. A demonstração usa exemplos locais, sem conexão bancária, backend de IA ou coleta de dados. A proposta foi informada pela referência https://lp.pierre.finance/lp/converse, sem reutilizar textos, imagens, preços ou credenciais da Pierre.

Advance, carteira digital, benefícios, Club e Pipou Coin Rewards foram preservados, assim como navegação responsiva, FAQ, simulador educativo e mensagem copiável para consultar o RH. Os serviços continuam apresentados como planejados, sujeitos à disponibilidade e à habilitação pela empresa.

## Animações e cartão

A referência de movimento é o vídeo fornecido em 09/12/2026: vitrine com produto central em destaque, itens laterais em perspectiva e mudança de cenário. `dist/motion.js` e `dist/motion.css` adaptam essa linguagem aos agentes, com seleção, setas, teclado e gesto horizontal, além de entradas ao rolar a página e movimentos suaves na abertura. O controle de animações permite pausar os efeitos e a preferência de movimento reduzido do sistema é respeitada.

A seção do cartão (`dist/card.js` e `dist/card.css`) alterna entre apresentação física e virtual. A imagem em `dist/assets/pipoupay-card.png` é um mockup conceitual gerado com Imagegen, não uma foto de um cartão já emitido. O prompt e a origem estão em `docs/card-image.md`.
