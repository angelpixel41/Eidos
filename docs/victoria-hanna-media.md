# Victoria Hanna — conteúdo e direitos de imagem

## Coleta e fontes

Foram preservados 31 assets visuais únicos depois de deduplicação perceptual: 20 imagens de quatro carrosséis públicos do Instagram e 11 assets visuais distintos do site público em Canva. Essa contagem inclui fotos, conteúdo gráfico e um antes/depois; portanto, não representa 31 fotografias da clínica. As URLs de origem, arquivo local, categoria e observações de uso estão no `origins.csv` do pacote de mídia.

Publicações consultadas:

- https://www.instagram.com/p/Dd107KKidNK/
- https://www.instagram.com/p/DbbbkJvEZuW/
- https://www.instagram.com/p/Das0qEFkcpO/
- https://www.instagram.com/p/DaOTs7IEZlE/
- https://victoriahannaclinica.my.canva.site/

Os carrosséis públicos foram obtidos pelo Instappa. O site Canva também forneceu imagens responsivas públicas. O processo não acessou conteúdo privado nem pressupõe licença de republicação.

## Tratamento e seleção

- 30 assets foram convertidos para WebP sem perda; o antes/depois foi mantido como PNG byte a byte, sem qualquer edição.
- Duplicatas visuais foram removidas por comparação perceptual (pHash, limiar de distância 5).
- O material foi organizado por infraestrutura, equipamento, equipe, pacientes/procedimentos, conteúdo, marca e itens não representativos da clínica.
- Algumas imagens mostram pessoas identificáveis, inclusive pacientes e uma criança. Elas ficam fora do repositório e do site público; seu uso exige autorização específica dos titulares e, quando aplicável, do responsável legal.
- Retratos e imagens de profissionais também precisam de confirmação dos direitos de uso antes da publicação.

## Situação de publicação

O responsável pelo projeto confirmou que obteve autorização dos titulares para publicar as imagens no domínio público. O site serve os arquivos pelo Worker a partir de um bucket R2, sem expor uma URL pública direta do bucket. O domínio final é indexável e tem canonical, sitemap, `robots.txt` e dados estruturados de negócio local.

## Conteúdo comercial

Serviços, nome, contatos, endereço e tecnologias da página foram transcritos de canais públicos da própria clínica. Nenhuma credencial além da informação publicada nesses canais foi acrescentada. O catálogo usa formulações condicionadas à avaliação individual e direciona dúvidas à clínica.
