# Relatório e Contas - PDF Files

Esta pasta contém os ficheiros PDF dos relatórios e contas da AAASE.

## Estrutura de Pastas

- `relatorios/` - Relatórios de atividades anuais
- `financeiros/` - Demonstrações financeiras, balanços, certificações

## Como Adicionar Novos PDFs

1. Coloque os ficheiros PDF nas pastas apropriadas:
   - Relatórios de atividades → `relatorios/`
   - Documentos financeiros → `financeiros/`

2. Nomeie os ficheiros seguindo este padrão:
   - `relatorio-atividades-2024.pdf`
   - `balanco-2024.pdf`
   - `certificacao-contas-2024.pdf`
   - etc.

3. Atualize o ficheiro `src/components/Reports.jsx` para incluir:
   - O novo ano na estrutura de dados `reportsData`
   - Os nomes corretos dos ficheiros

4. Modifique a função `handleDownload` para fazer download real:
   ```javascript
   const handleDownload = (fileName) => {
     const link = document.createElement('a')
     link.href = `/pdfs/relatorios/${fileName}` // ou `/pdfs/financeiros/${fileName}`
     link.download = fileName
     link.click()
   }
   ```

## Exemplo de Estrutura Final

```
public/pdfs/
├── relatorios/
│   ├── relatorio-atividades-2024.pdf
│   ├── relatorio-atividades-2023.pdf
│   └── relatorio-atividades-2022.pdf
└── financeiros/
    ├── balanco-2024.pdf
    ├── anexo-balanco-2024.pdf
    ├── certificacao-contas-2023.pdf
    └── parecer-fiscal-2022.pdf
```

## Notas

- Os ficheiros na pasta `public/` são servidos diretamente pelo servidor web
- Certifique-se de que os nomes dos ficheiros no código coincidem exatamente com os nomes reais
- Para ficheiros grandes, considere compressão ou otimização dos PDFs