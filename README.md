# 🌌 Meu Portfólio 3D

Bem-vindo ao repositório do meu portfólio pessoal! Desenvolvi este projeto para ser muito mais do que um simples currículo online. Ele é uma experiência interativa, construída com animações 3D, transições fluidas e uma temática espacial. 

O grande destaque é o **Teclado 3D interativo**, onde cada tecla representa uma das minhas habilidades tecnológicas.

🔗 **[Confira o Portfólio Ao Vivo Aqui](https://seusite.com)**

---

## ✨ Principais Funcionalidades

* **Experiência 3D Interativa:** Teclado customizado criado no Spline. Passe o mouse ou clique nas teclas para revelar detalhes sobre minhas habilidades.
* **Animações de Alto Desempenho:** Scroll suave, efeitos de hover e transições de tela animadas utilizando GSAP e Framer Motion.
* **Design Responsivo e Temático:** Fundo espacial animado com partículas, adaptável a qualquer tamanho de tela e com suporte nativo a Light/Dark Mode.
* **Contato Direto:** Formulário de contato funcional integrado com a API do Resend.

---

## 🛠️ Tecnologias Utilizadas

Abaixo está a stack principal utilizada para dar vida a este projeto:

| Categoria | Tecnologia |
| :--- | :--- |
| **Front-end** | Next.js 14, React 18, TypeScript |
| **Estilização** | Tailwind CSS, Shadcn UI, Aceternity UI |
| **Animações e 3D** | Spline Runtime, GSAP, Framer Motion, Lenis (Smooth Scroll) |
| **Integrações** | Resend (E-mail), Zod (Validação) |
| **Deploy** | Vercel |

---

## 🚀 Como rodar este projeto localmente

Se você quiser explorar o código ou rodar o projeto na sua máquina, siga os passos abaixo:

### Pré-requisitos
* Node.js (v18+)
* Gerenciador de pacotes (recomendado o uso do `pnpm`)

### Passo a Passo

1. **Clone o repositório:**
```bash
git clone [https://github.com/](https://github.com/)[Seu-Usuario]/[Seu-Repositorio].git
cd [Seu-Repositorio]
```

2. **Instale as dependências:**
```bash
pnpm install
```

3. **Configure as Variáveis de Ambiente:**
Crie um arquivo `.env.local` na raiz do projeto baseado no `.env.example`:
```bash
cp .env.example .env.local
```
> *Nota: Para o formulário de contato funcionar localmente, você precisará adicionar a sua própria `RESEND_API_KEY` no arquivo.*

4. **Inicie o servidor de desenvolvimento:**
```bash
pnpm dev
```

5. Abra [http://localhost:3000](http://localhost:3000) no seu navegador para ver o projeto rodando.

---

## 📂 Estrutura de Dados Personalizada

Toda a minha configuração pessoal de dados (projetos, redes sociais, links e textos) está organizada para fácil manutenção nos seguintes arquivos:

* `src/data/config.ts`: Informações gerais, SEO e links de redes sociais.
* `src/data/projects.tsx`: Dados e imagens dos projetos no portfólio.
* `src/data/constants.ts`: Lista de habilidades integradas com o teclado 3D e experiências.

---

## 🙏 Créditos

Este projeto foi construído e customizado a partir do excelente template open-source criado por [Naresh-Khatri](https://github.com/Naresh-Khatri/3d-portfolio). 

---
*Feito com ☕ e código por [Pedro  Augusto](https://github.com/[Pedro-AugustoDEV])*