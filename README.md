# AAASE Website

Website oficial da **AAASE - Associação dos Antigos Alunos Salesianos do Estoril**

## 🌟 Features

- **Modern React Website** built with Vite
- **Responsive Design** that works on all devices
- **Complete Information** about AAASE organization
- **Reports & Accounts Section** for PDF downloads
- **Contact Forms** and detailed contact information
- **Professional Styling** with AAASE branding

## 🚀 Quick Start

### Development
```bash
npm install
npm run dev
```

### Build for Production
```bash
npm run build
```

### Deploy to GitHub Pages
```bash
npm run deploy
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Navigation header
│   ├── Hero.jsx            # Hero section
│   ├── About.jsx           # About AAASE
│   ├── Services.jsx        # Services offered
│   ├── Reports.jsx         # Reports & Accounts
│   ├── Contact.jsx         # Contact information
│   └── Footer.jsx          # Footer
├── App.jsx                 # Main app component
└── main.jsx               # Entry point

public/
└── pdfs/
    ├── relatorios/         # Activity reports
    └── financeiros/        # Financial documents
```

## 🔧 Configuration

### Adding PDF Files

1. Add PDF files to appropriate folders:
   - Activity reports: `public/pdfs/relatorios/`
   - Financial documents: `public/pdfs/financeiros/`

2. Update `src/components/Reports.jsx` with new documents

3. Enable real downloads by updating the `handleDownload` function

### Deployment

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for complete deployment instructions.

## 📞 Organization Contact

**AAASE - Associação dos Antigos Alunos Salesianos do Estoril**
- **Address:** Rua de Dom Bosco nº. 1381, 2765-131 Estoril, Portugal
- **Phone:** +351 214 662 270
- **Email:** geral@aaase.pt
- **Website:** aaase.pt

## 🛠️ Built With

- [React](https://reactjs.org/) - UI Library
- [Vite](https://vitejs.dev/) - Build Tool
- [CSS3](https://www.w3.org/Style/CSS/) - Styling
- [GitHub Pages](https://pages.github.com/) - Hosting

## 📄 License

This project is created for AAASE - Associação dos Antigos Alunos Salesianos do Estoril.

---

**Fundada em 1977 | Unindo gerações, preservando valores salesianos**
