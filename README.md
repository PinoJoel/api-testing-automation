# REST API Testing Automation Suite (Playwright API + Contract Validation)

[![API Automation Tests](https://github.com/PinoJoel/api-testing-automation/actions/workflows/api-tests.yml/badge.svg)](https://github.com/PinoJoel/api-testing-automation/actions/workflows/api-tests.yml)
![Playwright](https://img.shields.io/badge/Playwright%20API-2EAD33?style=flat-square&logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![CI/CD](https://img.shields.io/badge/GitHub%20Actions-2088FF?style=flat-square&logo=github-actions&logoColor=white)

Suite de automatización de pruebas **API REST** construida con **Playwright `APIRequestContext`** y **JavaScript**, aplicando separación de responsabilidades (API Client + Contract Schema Validation), pruebas funcionales CRUD, escenarios negativos, validación de SLA de respuesta e integración continua en **GitHub Actions**.

---

## 🎯 Cobertura de Pruebas

| ID | Escenario | Tipo | Validación Principal |
| :--- | :--- | :--- | :--- |
| **API-01** | `GET /posts` (Listado completo) | Funcional / SLA / Contrato | HTTP `200`, tiempo de respuesta `< 3s`, 100 registros y contrato JSON |
| **API-02** | `GET /posts/1` (Recurso puntual) | Funcional / Contrato | HTTP `200`, validación estricta de tipos y campos (`id`, `userId`, `title`, `body`) |
| **API-03** | `GET /posts/999999` (Inexistente) | Negativo | HTTP `404` y payload vacío `{}` |
| **API-04** | `POST /posts` (Alta de recurso) | CRUD / Contrato | HTTP `201`, creación y eco exacto del payload enviado |
| **API-05** | `PUT /posts/1` (Actualización) | CRUD / Contrato | HTTP `200`, persistencia de campos modificados |
| **API-06** | `DELETE /posts/1` (Eliminación) | CRUD | HTTP `200` en borrado de recurso |

---

## 🗂️ Arquitectura del Proyecto

```text
api-testing-automation/
├── .github/workflows/
│   └── api-tests.yml         # Pipeline CI/CD en GitHub Actions + reporte HTML
├── clients/
│   └── PostsClient.js        # Capa Cliente HTTP (encapsula endpoints REST)
├── schemas/
│   └── postSchema.js         # Validador de contrato JSON
├── tests/
│   └── posts.api.spec.js     # Suite automatizada CRUD + Negativos + SLA
├── playwright.config.js      # Configuración de baseURL, headers y reporte HTML
└── package.json
```

---

## 🚀 Cómo ejecutar localmente

```bash
# 1. Clonar el repositorio
git clone https://github.com/PinoJoel/api-testing-automation.git
cd api-testing-automation

# 2. Instalar dependencias (no requiere descargar navegadores)
npm install

# 3. Ejecutar la suite de APIs
npm test

# 4. Abrir el reporte HTML interactivo
npm run report
```

---

👨‍💻 **Autor:** [Joel Pino](https://www.linkedin.com/in/pinojoe/) — QA Automation Engineer & SDET
