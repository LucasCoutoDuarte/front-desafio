# 🌿 ApoioBem - Frontend

Interface web para conectar pacientes a psicólogos voluntários, com foco em apoio emocional em situações de desastre.

---

## 🚀 Tecnologias

* React.js
* React Router
* Axios
* Context API
* CSS customizado

---

## 📂 Estrutura

```
src/
├── components/
├── pages/
├── services/
├── context/
├── routes/
├── styles/
├── assets/
```

---

## 🧠 Arquitetura

```
Pages → Components → Services (API) → Backend
```

---

## 🔐 Autenticação

* Login com JWT
* Token armazenado no localStorage
* Rotas protegidas com `ProtectedRoute`

---

## 📌 Funcionalidades

### 🏠 Home

* Landing page moderna
* Informações sobre o projeto

### 🔐 Login

* Autenticação com API
* Redirecionamento automático

### 📝 Cadastro

* Registro de paciente ou psicólogo

### 📊 Dashboard

* Listagem de psicólogos
* Ações de agendamento

### 📅 Agendamento

* Modal profissional
* Escolha de data e tipo de atendimento

### 👤 Perfil

* Visualização e edição de dados

---

## 🎨 UI/UX

* Design minimalista
* Cores suaves (azul, verde, neutro)
* Responsivo
* Animações leves

---

## ⚙️ Instalação

```bash
git clone <repo>
cd frontend
npm install
```

---

## ▶️ Rodar projeto

```bash
npm run dev
```

---

## 🔗 API

Configure a base URL em:

```
src/services/api.js
```

Exemplo:

```javascript
baseURL: "http://localhost:3000/api"
```

---

## 📈 Melhorias futuras

* Dark mode
* Chat em tempo real
* Notificações
* Filtro de psicólogos
* Agenda com horários

---

## 👨‍💻 Autor

**Lucas Couto Duarte**