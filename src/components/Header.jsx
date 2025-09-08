import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <h1>AAASE</h1>
          <p>Associação dos Antigos Alunos Salesianos do Estoril</p>
        </div>
        <nav className="nav">
          <ul>
            <li><a href="#home">Início</a></li>
            <li><a href="#about">Sobre Nós</a></li>
            <li><a href="#services">Serviços</a></li>
            <li><a href="#reports">Relatório e Contas</a></li>
            <li><a href="#contact">Contacto</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header