// JavaScript para a página de autoconhecimento

class AutoconhecimentoManager {
    constructor() {
        this.exercicioAtual = null;
        this.respostasExercicio = {};
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        // Botões dos exercícios
        const exercicioCards = document.querySelectorAll('.exercicio-card');
        exercicioCards.forEach(card => {
            const botao = card.querySelector('.btn');
            if (botao) {
                botao.addEventListener('click', () => {
                    const exercicioTipo = card.dataset.exercicio;
                    this.iniciarExercicio(exercicioTipo);
                });
            }
        });
        
        // Modal
        const modal = document.getElementById('modal-exercicio');
        const modalClose = document.querySelector('.modal-close');
        
        if (modalClose) {
            modalClose.addEventListener('click', () => {
                this.fecharModal();
            });
        }
        
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.fecharModal();
                }
            });
        }
        
        // Escape key para fechar modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.fecharModal();
            }
        });
    }
    
    iniciarExercicio(tipo) {
        this.exercicioAtual = tipo;
        this.respostasExercicio = {};
        
        const modal = document.getElementById('modal-exercicio');
        const exercicioContent = document.getElementById('exercicio-content');
        
        if (!modal || !exercicioContent) return;
        
        exercicioContent.innerHTML = this.criarConteudoExercicio(tipo);
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Adicionar event listeners específicos do exercício
        this.setupExercicioEventListeners(tipo);
    }
    
    criarConteudoExercicio(tipo) {
        switch (tipo) {
            case 'valores':
                return this.criarExercicioValores();
            case 'interesses':
                return this.criarExercicioInteresses();
            case 'personalidade':
                return this.criarExercicioPersonalidade();
            default:
                return '<p>Exercício não encontrado.</p>';
        }
    }
    
    criarExercicioValores() {
        const valores = [
            'Autonomia e Independência',
            'Estabilidade Financeira',
            'Reconhecimento e Prestígio',
            'Criatividade e Inovação',
            'Ajudar Outras Pessoas',
            'Trabalho em Equipe',
            'Desafios Intelectuais',
            'Equilíbrio Vida-Trabalho',
            'Crescimento Profissional',
            'Impacto Social Positivo',
            'Variedade e Mudança',
            'Liderança e Influência'
        ];
        
        return `
            <div style="padding: 2rem;">
                <h2 style="color: #1F2937; margin-bottom: 1rem;">Descobrindo seus Valores</h2>
                <p style="color: #6B7280; margin-bottom: 2rem;">
                    Selecione os 5 valores mais importantes para você em sua vida profissional. 
                    Pense no que realmente te motiva e te faz sentir realizado.
                </p>
                
                <div id="valores-lista" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; margin-bottom: 2rem;">
                    ${valores.map((valor, index) => `
                        <label style="display: flex; align-items: center; padding: 1rem; background: #F8FAFC; border-radius: 8px; cursor: pointer; transition: all 0.3s ease;">
                            <input type="checkbox" value="${valor}" style="margin-right: 0.75rem; transform: scale(1.2);">
                            <span style="color: #374151; font-weight: 500;">${valor}</span>
                        </label>
                    `).join('')}
                </div>
                
                <div style="text-align: center;">
                    <button id="finalizar-valores" class="btn btn-primary" disabled>
                        Ver Meus Valores Principais
                    </button>
                </div>
                
                <div id="resultado-valores" style="display: none; margin-top: 2rem; padding: 1.5rem; background: #F0F9FF; border-radius: 12px; border-left: 4px solid #6366F1;">
                    <!-- Resultado será inserido aqui -->
                </div>
            </div>
        `;
    }
    
    criarExercicioInteresses() {
        const areas = [
            { nome: 'Ciências e Pesquisa', descricao: 'Investigação, descobertas, método científico' },
            { nome: 'Tecnologia e Inovação', descricao: 'Programação, sistemas, soluções digitais' },
            { nome: 'Arte e Criatividade', descricao: 'Design, música, expressão artística' },
            { nome: 'Comunicação e Mídia', descricao: 'Jornalismo, marketing, redes sociais' },
            { nome: 'Saúde e Bem-estar', descricao: 'Medicina, psicologia, cuidado com pessoas' },
            { nome: 'Educação e Ensino', descricao: 'Transmitir conhecimento, formar pessoas' },
            { nome: 'Negócios e Empreendedorismo', descricao: 'Gestão, vendas, criação de empresas' },
            { nome: 'Direito e Justiça', descricao: 'Leis, advocacia, sistema judiciário' },
            { nome: 'Meio Ambiente e Sustentabilidade', descricao: 'Ecologia, conservação, energia renovável' },
            { nome: 'Esportes e Atividade Física', descricao: 'Educação física, treinamento, competições' }
        ];
        
        return `
            <div style="padding: 2rem;">
                <h2 style="color: #1F2937; margin-bottom: 1rem;">Mapeando seus Interesses</h2>
                <p style="color: #6B7280; margin-bottom: 2rem;">
                    Avalie seu nível de interesse em cada área abaixo, de 1 (pouco interesse) a 5 (muito interesse).
                </p>
                
                <div id="interesses-lista" style="margin-bottom: 2rem;">
                    ${areas.map((area, index) => `
                        <div style="margin-bottom: 1.5rem; padding: 1.5rem; background: #F8FAFC; border-radius: 12px;">
                            <h4 style="color: #1F2937; margin-bottom: 0.5rem;">${area.nome}</h4>
                            <p style="color: #6B7280; font-size: 0.9rem; margin-bottom: 1rem;">${area.descricao}</p>
                            <div style="display: flex; gap: 0.5rem; align-items: center;">
                                <span style="font-size: 0.9rem; color: #6B7280;">Pouco</span>
                                ${[1, 2, 3, 4, 5].map(valor => `
                                    <label style="cursor: pointer;">
                                        <input type="radio" name="interesse-${index}" value="${valor}" style="display: none;">
                                        <div class="interesse-radio" data-valor="${valor}" style="width: 40px; height: 40px; border: 2px solid #E5E7EB; border-radius: 50%; display: flex; align-items: center; justify-content: center; transition: all 0.3s ease; font-weight: 600; color: #6B7280;">
                                            ${valor}
                                        </div>
                                    </label>
                                `).join('')}
                                <span style="font-size: 0.9rem; color: #6B7280;">Muito</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div style="text-align: center;">
                    <button id="finalizar-interesses" class="btn btn-primary">
                        Ver Meu Perfil de Interesses
                    </button>
                </div>
                
                <div id="resultado-interesses" style="display: none; margin-top: 2rem;">
                    <!-- Resultado será inserido aqui -->
                </div>
            </div>
        `;
    }
    
    criarExercicioPersonalidade() {
        const perguntas = [
            {
                pergunta: 'Em festas e eventos sociais, você geralmente:',
                opcoes: [
                    'Procura conhecer muitas pessoas novas',
                    'Conversa com algumas pessoas conhecidas',
                    'Prefere ficar em grupos pequenos',
                    'Sente-se mais confortável observando'
                ]
            },
            {
                pergunta: 'Quando precisa tomar uma decisão importante, você:',
                opcoes: [
                    'Analisa todos os dados e fatos disponíveis',
                    'Confia na sua intuição e sentimentos',
                    'Busca conselhos de pessoas experientes',
                    'Considera o impacto nas outras pessoas'
                ]
            },
            {
                pergunta: 'Seu ambiente de trabalho ideal seria:',
                opcoes: [
                    'Dinâmico e cheio de novidades',
                    'Organizado e previsível',
                    'Colaborativo e social',
                    'Tranquilo e focado'
                ]
            },
            {
                pergunta: 'Quando enfrenta um problema, você:',
                opcoes: [
                    'Busca soluções criativas e inovadoras',
                    'Aplica métodos testados e comprovados',
                    'Discute com outras pessoas para ter diferentes perspectivas',
                    'Reflete sozinho antes de agir'
                ]
            },
            {
                pergunta: 'O que mais te motiva no trabalho?',
                opcoes: [
                    'Desafios e oportunidades de crescimento',
                    'Estabilidade e segurança',
                    'Reconhecimento e feedback positivo',
                    'Autonomia e independência'
                ]
            }
        ];
        
        return `
            <div style="padding: 2rem;">
                <h2 style="color: #1F2937; margin-bottom: 1rem;">Perfil de Personalidade</h2>
                <p style="color: #6B7280; margin-bottom: 2rem;">
                    Responda às perguntas abaixo para descobrir características importantes da sua personalidade.
                </p>
                
                <div id="personalidade-questionario">
                    ${perguntas.map((pergunta, index) => `
                        <div style="margin-bottom: 2rem; padding: 1.5rem; background: #F8FAFC; border-radius: 12px;">
                            <h4 style="color: #1F2937; margin-bottom: 1rem;">${index + 1}. ${pergunta.pergunta}</h4>
                            <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                                ${pergunta.opcoes.map((opcao, opcaoIndex) => `
                                    <label style="display: flex; align-items: center; padding: 0.75rem; background: white; border-radius: 8px; cursor: pointer; transition: all 0.3s ease;">
                                        <input type="radio" name="personalidade-${index}" value="${opcaoIndex}" style="margin-right: 0.75rem;">
                                        <span style="color: #374151;">${opcao}</span>
                                    </label>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div style="text-align: center;">
                    <button id="finalizar-personalidade" class="btn btn-primary">
                        Ver Meu Perfil de Personalidade
                    </button>
                </div>
                
                <div id="resultado-personalidade" style="display: none; margin-top: 2rem;">
                    <!-- Resultado será inserido aqui -->
                </div>
            </div>
        `;
    }
    
    setupExercicioEventListeners(tipo) {
        switch (tipo) {
            case 'valores':
                this.setupValoresListeners();
                break;
            case 'interesses':
                this.setupInteressesListeners();
                break;
            case 'personalidade':
                this.setupPersonalidadeListeners();
                break;
        }
    }
    
    setupValoresListeners() {
        const checkboxes = document.querySelectorAll('#valores-lista input[type="checkbox"]');
        const finalizarBtn = document.getElementById('finalizar-valores');
        
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                const selecionados = document.querySelectorAll('#valores-lista input[type="checkbox"]:checked');
                
                // Limitar a 5 seleções
                if (selecionados.length > 5) {
                    checkbox.checked = false;
                    Utils.showNotification('Selecione apenas 5 valores.', 'warning');
                    return;
                }
                
                // Atualizar visual
                const label = checkbox.parentElement;
                if (checkbox.checked) {
                    label.style.background = 'linear-gradient(135deg, #6366F1, #8B5CF6)';
                    label.style.color = 'white';
                } else {
                    label.style.background = '#F8FAFC';
                    label.style.color = '#374151';
                }
                
                // Habilitar botão se 5 valores selecionados
                finalizarBtn.disabled = selecionados.length !== 5;
            });
        });
        
        finalizarBtn.addEventListener('click', () => {
            this.finalizarExercicioValores();
        });
    }
    
    setupInteressesListeners() {
        const radios = document.querySelectorAll('.interesse-radio');
        const finalizarBtn = document.getElementById('finalizar-interesses');
        
        radios.forEach(radio => {
            radio.addEventListener('click', () => {
                const input = radio.parentElement.querySelector('input');
                input.checked = true;
                
                // Resetar outros radios do mesmo grupo
                const groupName = input.name;
                const groupRadios = document.querySelectorAll(`input[name="${groupName}"]`);
                groupRadios.forEach(groupInput => {
                    const groupRadio = groupInput.parentElement.querySelector('.interesse-radio');
                    if (groupInput === input) {
                        groupRadio.style.background = 'linear-gradient(135deg, #6366F1, #8B5CF6)';
                        groupRadio.style.borderColor = '#6366F1';
                        groupRadio.style.color = 'white';
                    } else {
                        groupRadio.style.background = 'white';
                        groupRadio.style.borderColor = '#E5E7EB';
                        groupRadio.style.color = '#6B7280';
                    }
                });
            });
        });
        
        finalizarBtn.addEventListener('click', () => {
            this.finalizarExercicioInteresses();
        });
    }
    
    setupPersonalidadeListeners() {
        const finalizarBtn = document.getElementById('finalizar-personalidade');
        
        finalizarBtn.addEventListener('click', () => {
            this.finalizarExercicioPersonalidade();
        });
    }
    
    finalizarExercicioValores() {
        const selecionados = document.querySelectorAll('#valores-lista input[type="checkbox"]:checked');
        const valores = Array.from(selecionados).map(input => input.value);
        
        const resultado = document.getElementById('resultado-valores');
        resultado.innerHTML = `
            <h3 style="color: #1F2937; margin-bottom: 1rem;">Seus 5 Valores Principais:</h3>
            <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 1.5rem;">
                ${valores.map(valor => `
                    <span style="background: linear-gradient(135deg, #6366F1, #8B5CF6); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-weight: 500;">
                        ${valor}
                    </span>
                `).join('')}
            </div>
            <p style="color: #6B7280; margin-bottom: 1rem;">
                Estes valores são fundamentais para sua satisfação profissional. 
                Procure carreiras que permitam expressar e viver estes valores no dia a dia.
            </p>
            <div style="text-align: center;">
                <a href="teste-vocacional.html" class="btn btn-primary">
                    Fazer Teste Vocacional
                </a>
            </div>
        `;
        resultado.style.display = 'block';
        
        // Salvar no localStorage
        Utils.saveToStorage('valores_principais', valores);
        Utils.showNotification('Valores salvos com sucesso!', 'success');
    }
    
    finalizarExercicioInteresses() {
        const areas = [
            'Ciências e Pesquisa', 'Tecnologia e Inovação', 'Arte e Criatividade',
            'Comunicação e Mídia', 'Saúde e Bem-estar', 'Educação e Ensino',
            'Negócios e Empreendedorismo', 'Direito e Justiça', 
            'Meio Ambiente e Sustentabilidade', 'Esportes e Atividade Física'
        ];
        
        const interesses = [];
        areas.forEach((area, index) => {
            const input = document.querySelector(`input[name="interesse-${index}"]:checked`);
            if (input) {
                interesses.push({
                    area: area,
                    nivel: parseInt(input.value)
                });
            }
        });
        
        // Ordenar por nível de interesse
        interesses.sort((a, b) => b.nivel - a.nivel);
        const top5 = interesses.slice(0, 5);
        
        const resultado = document.getElementById('resultado-interesses');
        resultado.innerHTML = `
            <div style="padding: 1.5rem; background: #F0F9FF; border-radius: 12px; border-left: 4px solid #6366F1;">
                <h3 style="color: #1F2937; margin-bottom: 1rem;">Suas Principais Áreas de Interesse:</h3>
                <div style="margin-bottom: 1.5rem;">
                    ${top5.map((interesse, index) => `
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; background: white; border-radius: 8px; margin-bottom: 0.5rem;">
                            <span style="color: #374151; font-weight: 500;">${index + 1}. ${interesse.area}</span>
                            <div style="display: flex; gap: 0.25rem;">
                                ${[1, 2, 3, 4, 5].map(i => `
                                    <div style="width: 12px; height: 12px; border-radius: 50%; background: ${i <= interesse.nivel ? '#6366F1' : '#E5E7EB'};"></div>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
                <p style="color: #6B7280; margin-bottom: 1rem;">
                    Estas são as áreas que mais despertam seu interesse. 
                    Explore carreiras relacionadas a estes campos.
                </p>
                <div style="text-align: center;">
                    <a href="carreiras.html" class="btn btn-primary">
                        Explorar Carreiras
                    </a>
                </div>
            </div>
        `;
        resultado.style.display = 'block';
        
        // Salvar no localStorage
        Utils.saveToStorage('areas_interesse', top5);
        Utils.showNotification('Interesses salvos com sucesso!', 'success');
    }
    
    finalizarExercicioPersonalidade() {
        const respostas = [];
        for (let i = 0; i < 5; i++) {
            const input = document.querySelector(`input[name="personalidade-${i}"]:checked`);
            if (input) {
                respostas.push(parseInt(input.value));
            }
        }
        
        if (respostas.length < 5) {
            Utils.showNotification('Por favor, responda todas as perguntas.', 'warning');
            return;
        }
        
        // Análise simples do perfil
        const perfil = this.analisarPersonalidade(respostas);
        
        const resultado = document.getElementById('resultado-personalidade');
        resultado.innerHTML = `
            <div style="padding: 1.5rem; background: #F0F9FF; border-radius: 12px; border-left: 4px solid #6366F1;">
                <h3 style="color: #1F2937; margin-bottom: 1rem;">Seu Perfil de Personalidade:</h3>
                <div style="background: white; padding: 1.5rem; border-radius: 8px; margin-bottom: 1.5rem;">
                    <h4 style="color: #6366F1; margin-bottom: 1rem;">${perfil.tipo}</h4>
                    <p style="color: #6B7280; line-height: 1.6; margin-bottom: 1rem;">${perfil.descricao}</p>
                    <div>
                        <strong style="color: #1F2937;">Características principais:</strong>
                        <ul style="color: #6B7280; margin-top: 0.5rem;">
                            ${perfil.caracteristicas.map(carac => `<li>${carac}</li>`).join('')}
                        </ul>
                    </div>
                </div>
                <p style="color: #6B7280; margin-bottom: 1rem;">
                    Este perfil pode te ajudar a entender que tipos de ambiente e atividades 
                    profissionais são mais adequados para você.
                </p>
                <div style="text-align: center;">
                    <a href="teste-vocacional.html" class="btn btn-primary">
                        Fazer Teste Vocacional
                    </a>
                </div>
            </div>
        `;
        resultado.style.display = 'block';
        
        // Salvar no localStorage
        Utils.saveToStorage('perfil_personalidade', perfil);
        Utils.showNotification('Perfil salvo com sucesso!', 'success');
    }
    
    analisarPersonalidade(respostas) {
        // Análise simplificada baseada nas respostas
        const [social, decisao, ambiente, problema, motivacao] = respostas;
        
        let tipo = '';
        let descricao = '';
        let caracteristicas = [];
        
        if (social <= 1 && decisao <= 1) {
            tipo = 'Analítico e Reflexivo';
            descricao = 'Você prefere ambientes mais tranquilos e gosta de analisar situações antes de agir. Tende a ser mais introspectivo e valoriza a precisão.';
            caracteristicas = ['Pensamento analítico', 'Atenção aos detalhes', 'Trabalho independente', 'Tomada de decisão cuidadosa'];
        } else if (social >= 2 && problema >= 2) {
            tipo = 'Colaborativo e Criativo';
            descricao = 'Você gosta de trabalhar com pessoas e busca soluções inovadoras. É sociável e valoriza a colaboração em equipe.';
            caracteristicas = ['Trabalho em equipe', 'Criatividade', 'Comunicação', 'Flexibilidade'];
        } else if (motivacao >= 2 && ambiente <= 1) {
            tipo = 'Ambicioso e Focado';
            descricao = 'Você é motivado por desafios e crescimento profissional. Prefere ambientes organizados onde pode focar em seus objetivos.';
            caracteristicas = ['Orientação para resultados', 'Ambição', 'Organização', 'Foco em objetivos'];
        } else {
            tipo = 'Equilibrado e Adaptável';
            descricao = 'Você demonstra um perfil equilibrado, conseguindo se adaptar a diferentes situações e ambientes de trabalho.';
            caracteristicas = ['Adaptabilidade', 'Versatilidade', 'Equilíbrio', 'Flexibilidade'];
        }
        
        return { tipo, descricao, caracteristicas };
    }
    
    fecharModal() {
        const modal = document.getElementById('modal-exercicio');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
}

// Inicializar quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.exercicios-section')) {
        new AutoconhecimentoManager();
    }
});

