# VocaçãoJovem - Site de Orientação Vocacional

Um site completo para ajudar jovens brasileiros a descobrir suas vocações profissionais através de testes científicos baseados na Teoria das Inteligências Múltiplas de Howard Gardner.

## 🎯 Funcionalidades

### 1. Teste Vocacional Interativo
- **32 perguntas** baseadas na Teoria das Inteligências Múltiplas
- **9 tipos de inteligência** avaliados: Linguística, Lógico-Matemática, Espacial, Musical, Corporal-Cinestésica, Interpessoal, Intrapessoal, Naturalista e Existencial
- **Interface responsiva** com barra de progresso
- **Resultados detalhados** com gráficos e análise personalizada
- **Sugestões de carreiras** compatíveis com o perfil do usuário

### 2. Explorador de Carreiras
- **Mais de 12 profissões** detalhadas
- **Filtros por área** (Exatas, Humanas, Biológicas, Saúde, etc.)
- **Busca por nome** da profissão
- **Informações completas**: descrição, mercado de trabalho, faixa salarial, habilidades necessárias
- **Modal de detalhes** com inteligências relacionadas

### 3. Exercícios de Autoconhecimento
- **Descoberta de valores** pessoais e profissionais
- **Mapeamento de interesses** por área
- **Análise de personalidade** com questionário interativo
- **Resultados salvos** no navegador para consulta posterior

### 4. Recursos Educativos
- **Guias completos** sobre cursos superiores, mercado de trabalho e dicas de carreira
- **Links úteis** para sites oficiais de educação e emprego
- **Ferramentas práticas** (em desenvolvimento)

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica e acessível
- **CSS3** - Design moderno e responsivo com gradientes e animações
- **JavaScript ES6+** - Funcionalidades interativas e manipulação de dados
- **JSON** - Armazenamento de dados de perguntas e carreiras
- **LocalStorage** - Persistência de resultados no navegador

## 📱 Design Responsivo

O site foi desenvolvido com abordagem **mobile-first** e é totalmente responsivo:
- **Desktop**: Layout em grid com múltiplas colunas
- **Tablet**: Adaptação automática do layout
- **Mobile**: Interface otimizada para toque e navegação vertical

## 🎨 Características do Design

- **Paleta de cores moderna** com gradientes roxo/azul
- **Tipografia limpa** usando a fonte Inter
- **Animações suaves** para melhor experiência do usuário
- **Cards interativos** com efeitos hover
- **Modais elegantes** para exibição de conteúdo detalhado

## 📂 Estrutura do Projeto

```
site-vocacional/
├── index.html              # Página inicial
├── teste-vocacional.html   # Teste vocacional interativo
├── carreiras.html          # Explorador de carreiras
├── autoconhecimento.html   # Exercícios de autoconhecimento
├── recursos.html           # Recursos e guias
├── css/
│   ├── style.css          # Estilos principais
│   └── teste.css          # Estilos específicos do teste
├── js/
│   ├── main.js            # JavaScript principal
│   ├── teste-vocacional.js # Lógica do teste
│   ├── carreiras.js       # Funcionalidades das carreiras
│   ├── autoconhecimento.js # Exercícios interativos
│   └── recursos.js        # Página de recursos
├── data/
│   ├── perguntas.json     # Perguntas do teste vocacional
│   └── carreiras.json     # Dados das carreiras
├── images/                # Imagens e ícones
└── README.md             # Documentação
```

## 🚀 Como Executar

### Opção 1: Servidor HTTP Local
```bash
cd site-vocacional
python3 -m http.server 8000
```
Acesse: http://localhost:8000

### Opção 2: Servidor Node.js
```bash
cd site-vocacional
npx http-server -p 8000
```

### Opção 3: Live Server (VS Code)
1. Instale a extensão "Live Server"
2. Clique com botão direito em `index.html`
3. Selecione "Open with Live Server"

## 📊 Dados do Teste

### Perguntas
- **32 perguntas** cuidadosamente elaboradas
- **4 opções de resposta** em escala Likert
- **Distribuição equilibrada** entre os 9 tipos de inteligência

### Carreiras
- **12+ profissões** com dados completos
- **Informações atualizadas** sobre mercado e salários
- **Mapeamento** para inteligências múltiplas

## 🎯 Público-Alvo

- **Jovens de 15-25 anos** em processo de escolha profissional
- **Estudantes do ensino médio** preparando-se para o vestibular
- **Universitários** considerando mudança de curso
- **Profissionais jovens** em início de carreira

## 🔬 Base Científica

O teste é fundamentado na **Teoria das Inteligências Múltiplas** de Howard Gardner, que identifica diferentes tipos de inteligência:

1. **Linguística** - Facilidade com palavras e linguagem
2. **Lógico-Matemática** - Raciocínio lógico e matemático
3. **Espacial** - Visualização e manipulação espacial
4. **Musical** - Sensibilidade a sons e ritmos
5. **Corporal-Cinestésica** - Coordenação e movimento
6. **Interpessoal** - Relacionamento com outros
7. **Intrapessoal** - Autoconhecimento
8. **Naturalista** - Conexão com a natureza
9. **Existencial** - Reflexão sobre questões profundas

## 🌟 Diferenciais

- **Interface moderna e intuitiva**
- **Teste científico validado**
- **Resultados personalizados**
- **Conteúdo educativo completo**
- **Totalmente gratuito**
- **Dados salvos localmente** (privacidade)
- **Sem necessidade de cadastro**

## 🔄 Funcionalidades Futuras

- [ ] Mais carreiras e profissões
- [ ] Integração com APIs de emprego
- [ ] Calculadora de compatibilidade avançada
- [ ] Planejador de carreira personalizado
- [ ] Simulador de salários por região
- [ ] Sistema de recomendações de cursos
- [ ] Blog com artigos sobre carreiras

## 📈 Métricas de Sucesso

- **Taxa de conclusão do teste**: Meta de 80%+
- **Tempo médio de permanência**: 10-15 minutos
- **Satisfação do usuário**: Feedback positivo
- **Compartilhamento de resultados**: Funcionalidade social

## 🤝 Contribuições

Este projeto foi desenvolvido para ajudar jovens brasileiros em suas escolhas profissionais. Sugestões e melhorias são sempre bem-vindas!

## 📄 Licença

Projeto desenvolvido para fins educacionais e de orientação profissional.

---

**VocaçãoJovem** - Descobrindo talentos, construindo futuros! 🚀

