import React, { useState } from 'react'
import './Reports.css'

const Reports = () => {
  const [selectedYear, setSelectedYear] = useState(null)

  const reportsData = {
    2024: {
      activityReports: [
        { name: 'Relatório de Atividades', file: 'relatorio-atividades-2024.pdf' }
      ],
      financialReports: [
        { name: 'Balanço', file: 'balanco-2024.pdf' },
        { name: 'Anexo ao Balanço e Demonstração de Resultados', file: 'anexo-balanco-2024.pdf' }
      ]
    },
    2023: {
      activityReports: [
        { name: 'Relatório de Atividades', file: 'relatorio-atividades-2023.pdf' }
      ],
      financialReports: [
        { name: 'Balanço', file: 'balanco-2023.pdf' },
        { name: 'Anexo ao Balanço e Demonstração de Resultados', file: 'anexo-balanco-2023.pdf' },
        { name: 'Certificação Legal das Contas', file: 'certificacao-contas-2023.pdf' }
      ]
    },
    2022: {
      activityReports: [
        { name: 'Relatório de Atividades', file: 'relatorio-atividades-2022.pdf' }
      ],
      financialReports: [
        { name: 'Balanço', file: 'balanco-2022.pdf' },
        { name: 'Anexo ao Balanço e Demonstração de Resultados', file: 'anexo-balanco-2022.pdf' },
        { name: 'Certificação Legal das Contas', file: 'certificacao-contas-2022.pdf' },
        { name: 'Parecer Fiscal', file: 'parecer-fiscal-2022.pdf' }
      ]
    },
    2021: {
      activityReports: [
        { name: 'Relatório de Atividades', file: 'relatorio-atividades-2021.pdf' }
      ],
      financialReports: [
        { name: 'Balanço', file: 'balanco-2021.pdf' },
        { name: 'Anexo ao Balanço e Demonstração de Resultados', file: 'anexo-balanco-2021.pdf' },
        { name: 'Certificação Legal das Contas', file: 'certificacao-contas-2021.pdf' }
      ]
    },
    2020: {
      activityReports: [
        { name: 'Relatório de Atividades', file: 'relatorio-atividades-2020.pdf' }
      ],
      financialReports: [
        { name: 'Balanço', file: 'balanco-2020.pdf' },
        { name: 'Anexo ao Balanço', file: 'anexo-balanco-2020.pdf' },
        { name: 'Demonstração de Resultados', file: 'demonstracao-resultados-2020.pdf' },
        { name: 'Certificação Legal das Contas', file: 'certificacao-contas-2020.pdf' }
      ]
    }
  }

  const toggleYear = (year) => {
    setSelectedYear(selectedYear === year ? null : year)
  }

  const handleDownload = (fileName, category) => {
    // For production: uncomment the lines below and remove the alert
    // const link = document.createElement('a')
    // link.href = `/pdfs/${category}/${fileName}`
    // link.download = fileName
    // link.click()
    
    // Demo version - remove this alert when real PDFs are available
    alert(`Download iniciado: ${fileName}\n\nCategoria: ${category}\nLocalização: /pdfs/${category}/${fileName}\n\nNota: Este é um exemplo. Em produção, o ficheiro seria descarregado.`)
  }

  return (
    <section id="reports" className="reports">
      <div className="container">
        <h2>Relatório e Contas</h2>
        <p className="reports-subtitle">
          Consulte e descarregue os relatórios de atividades e demonstrações financeiras da AAASE
        </p>
        
        <div className="reports-content">
          <div className="years-list">
            {Object.keys(reportsData).sort((a, b) => b - a).map(year => (
              <div key={year} className="year-section">
                <button 
                  className={`year-header ${selectedYear === year ? 'active' : ''}`}
                  onClick={() => toggleYear(year)}
                >
                  <span className="year-number">{year}</span>
                  <span className="toggle-icon">{selectedYear === year ? '−' : '+'}</span>
                </button>
                
                {selectedYear === year && (
                  <div className="year-content">
                    {reportsData[year].activityReports.length > 0 && (
                      <div className="report-category">
                        <h4>Relatório de Atividades</h4>
                        <div className="documents-list">
                          {reportsData[year].activityReports.map((doc, index) => (
                            <div key={index} className="document-item">
                              <button 
                                className="download-btn"
                                onClick={() => handleDownload(doc.file, 'relatorios')}
                              >
                                <span className="document-icon">📄</span>
                                <span className="document-name">{doc.name}</span>
                                <span className="download-icon">⬇</span>
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {reportsData[year].financialReports.length > 0 && (
                      <div className="report-category">
                        <h4>Demonstrações Financeiras e Certificação das Contas</h4>
                        <div className="documents-list">
                          {reportsData[year].financialReports.map((doc, index) => (
                            <div key={index} className="document-item">
                              <button 
                                className="download-btn"
                                onClick={() => handleDownload(doc.file, 'financeiros')}
                              >
                                <span className="document-icon">📊</span>
                                <span className="document-name">{doc.name}</span>
                                <span className="download-icon">⬇</span>
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        
        <div className="reports-note">
          <p>
            <strong>Nota:</strong> Para aceder aos documentos mais antigos ou solicitar informações adicionais, 
            entre em contacto connosco através do email <a href="mailto:geral@aaase.pt">geral@aaase.pt</a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Reports