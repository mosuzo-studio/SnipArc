---
title: "Notas da versão"
layout: "~/layouts/MarkdownLayout.astro"
showReleaseDates: true
---

[Ver a página de downloads](/pt-br/download)

## v8.4.6

- **More arrows** agora oferece os mesmos controles nas capturas, nas imagens fixadas e no editor de imagens integrado. Ao abrir o painel a partir de um estilo predefinido, você começa com um arco afilado. Ao reabrir o painel, os ajustes de início, haste e fim são mantidos.
- Depois de desenhar uma seta, fixe a captura na área de trabalho e pressione a **barra de espaço** para continuar a edição. Alterar ou apagar a seta não deixa mais vestígios do traço anterior.
- Os atalhos de **Desfazer** e **Refazer** continuam funcionando após um clique no painel de estilo da imagem fixada. Com a ferramenta de seta ativa, você pode editar a seta assim que a recupera com Refazer.
- **Área de trabalho remota.** No Windows, no macOS e no Linux (X11), o SnipArc exibe um cursor de software quando o ponteiro fica totalmente transparente durante a captura ou a anotação. Esse cursor não aparece na imagem final.
- **macOS** Você pode ativar **Use a software cursor while snipping** nos ajustes de aparência da seleção. No DMG, uma seta laranja indica como arrastar o SnipArc para a pasta Aplicativos.
- **Linux** É possível ativar o cursor de software manualmente no X11 e no Wayland. Na prévia de vários monitores do Wayland, escolha **Edit or save…** para abrir a seleção no editor de imagens integrado.

[Baixar a versão 8.4.6](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.6)

## v8.4.5

- Leia códigos QR e de barras sem internet em capturas e imagens fixadas. Copie os resultados e consulte o histórico da sessão atual.
- O clique duplo em uma imagem fixada pode reduzi-la a uma miniatura e restaurar o zoom anterior com outro clique duplo. [#3](https://github.com/mosuzo-studio/SnipArc/issues/3)
- Modelos de IA maiores podem ser baixados separadamente nas configurações. O pacote básico inclui OCR offline e os componentes de IA padrão. [#4](https://github.com/mosuzo-studio/SnipArc/issues/4)
- **Windows** Foram corrigidas falhas na detecção ao passar o mouse e no posicionamento da opção de administrador. A edição MSIX corrige a inicialização automática e inclui os componentes de IA offline.
- **macOS** A captura personalizada permite definir tamanho, posição, atraso e predefinições. A prévia é compatível com Retina e a notificação de cópia pode abrir o editor.
- **Linux** A janela de controle oferece captura personalizada e histórico de leitura. O Wayland aceita regiões predefinidas e notificações ao copiar.

[Windows](/pt-br/download#windows-download) · [macOS](/pt-br/download#macos) · [Linux x86_64](/pt-br/download#linux) · [Notas da versão no GitHub](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.5)

## v8.4.4

- **Fórmulas LaTeX nas anotações de texto.** Insira fórmulas na mesma linha do texto ou em um bloco separado, com prévia em tempo real. O editor oferece busca de modelos, preenchimento automático de LaTeX e histórico local. As fórmulas continuam editáveis e aparecem nas capturas exportadas.
- **Barra de ferramentas mais personalizável.** Mova ou remova grupos padrão, reorganize ou oculte os botões de confirmação e cancelamento e restaure itens na biblioteca de botões.
- **Diagnóstico e atualizações.** Nas configurações, você pode enviar um relatório de diagnóstico, salvar um pacote de diagnóstico localmente ou ativar o envio automático de relatórios de falhas futuros. Os lembretes de atualização aparecem no momento oportuno.
- **Windows.** Foi corrigido o conflito entre mover o cursor com WASD e os atalhos de anotação. Use Alt+número para alternar ferramentas. A lupa mantém o tamanho correto após trocar de monitor ou mudar a escala. O guia de início rápido fica no menu da bandeja.
- **macOS.** Corrigimos a posição da barra de ferramentas na primeira captura e o deslocamento da barra de edição de imagens fixadas. Ao salvar, a barra da captura é ocultada antes de abrir a caixa de diálogo, sem o clarão preto. Melhoramos os contornos das fórmulas LaTeX e corrigimos a exibição de texto em inglês nas anotações e nos PNGs exportados, a composição em pinyin e a posição da janela de sugestões. O guia não abre mais automaticamente na primeira execução.
- **Prévia para Linux.** Removemos o fundo excedente sob a barra de edição de imagens fixadas no Wayland. O guia de início rápido esclarece que essas imagens abrem em uma janela separada.

[Windows](/pt-br/download#windows-download) · [macOS](/pt-br/download#macos) · [Linux x86_64](/pt-br/download#linux) · [Notas da versão no GitHub](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.4)

## v8.4.1

- OCR offline, recorte com IA e borracha com IA são baixados no primeiro uso, com progresso, velocidade, retomada e proxy. O instalador do Windows tem cerca de 13 MB.
- A primeira captura orienta a escolha do layout e mostra o progresso do download de IA na mesma janela.
- O visualizador e o editor de imagens são integrados. No macOS, abra o DMG universal e arraste o SnipArc para Aplicativos.
- Na China continental, o espelho local tem prioridade, com GitHub como alternativa. Corrigidos travamentos, notificações de downloads em segundo plano e ajustes de proxy. Adicionadas 44 traduções.

## v8.4.0 — SnipArc para macOS

- Compatível com macOS 15.0 ou posterior. Um DMG universal para Intel e Apple Silicon inclui SnipArc e ImagePerch.
- Captura de área ou janela, anotações, fixação e OCR offline. A barra de menus abre a captura e os ajustes.
- Inicialização no login, verificação de atualizações e do DMG e retomada dos downloads. Atualize substituindo os aplicativos em Aplicativos.
- Captura com rolagem, gravação de tela e GIF, e WindowSift estão disponíveis no Windows. No macOS, recorte com IA e borracha com IA exigem runtime e modelos.

## v8.3.0

- Feedback e avaliações no aplicativo, votação de recursos, primeiras impressões e acompanhamento de contatos.
- Nome padrão: SnipArc_YYYY-MM-DD_HH-mm-ss.png. Salvamento rápido, salvamento automático e backup de imagens fixadas usam gravações atômicas.
- A captura e as janelas de resultado ignoram as janelas do próprio SnipArc. Janelas externas que aparecem depois também são ignoradas e a detecção é refeita.
- O MSAA reduziu o tempo de reconhecimento de tabelas grandes de mais de 195 ms para cerca de 5 ms. Corrigida a posição do contorno quando eventos de movimento do mouse eram perdidos.

## v8.2.0

- Imagens fixadas oferecem recorte com IA, borracha com IA e OCR offline, com seleção e cópia de texto na imagem.
- Ações de mouse personalizáveis. Melhorias nas dicas da barra, nos atalhos de adesivos e no registro de atalhos durante a inicialização. Adicionados feedback e exportação de diagnósticos com dados sensíveis ocultos.

## v7.20.8

Versão histórica. As capturas do site são do SnipArc v7.20.9.

O exemplo mostra seleção, anotação, cópia e salvamento. Os recursos dependem da versão.

[Ler a ajuda](/pt-br/faq)
