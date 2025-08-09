// JavaScript para o teste vocacional

class TesteVocacional {
    constructor() {
        this.perguntas = [];
        this.respostas = {};
        this.perguntaAtual = 0;
        this.resultados = null;
        
        this.init();
    }
    
    async init() {
        await this.carregarPerguntas();
        this.setupEventListeners();
        this.verificarResultadoSalvo();
    }
    
    async carregarPerguntas() {
        try {
            const response = await fetch('data/perguntas.json');
            const data = await response.json();
            this.perguntas = data.perguntas;
        } catch (error) {
            console.error('Erro ao carregar perguntas:', error);
            Utils.showNotification('Erro ao carregar o teste. Tente novamente.', 'error');
        }
    }
    
    setupEventListeners() {
        // Botão iniciar teste
        const btnIniciar = document.getElementById('iniciar-teste');
        if (btnIniciar) {
            btnIniciar.addEventListener('click', () => this.iniciarTeste());
        }
        
        // Botões de navegação
        const btnAnterior = document.getElementById('btn-anterior');
        const btnProximo = document.getElementById('btn-proximo');
        
        if (btnAnterior) {
            btnAnterior.addEventListener('click', () => this.perguntaAnterior());
        }
        
        if (btnProximo) {
            btnProximo.addEventListener('click', () => this.proximaPergunta());
        }
        
        // Opções de resposta
        document.addEventListener('change', (e) => {
            if (e.target.name === 'resposta') {
                this.salvarResposta(e.target.value);
                this.atualizarBotaoProximo();
            }
        });
        
        // Botão refazer teste
        const btnRefazer = document.getElementById('btn-refazer');
        if (btnRefazer) {
            btnRefazer.addEventListener('click', () => this.refazerTeste());
        }
        
        // Botão compartilhar
        const btnCompartilhar = document.getElementById('btn-compartilhar');
        if (btnCompartilhar) {
            btnCompartilhar.addEventListener('click', () => this.compartilharResultado());
        }
    }
    
    verificarResultadoSalvo() {
        const resultadoSalvo = Utils.loadFromStorage('teste_vocacional_resultado');
        if (resultadoSalvo) {
            this.resultados = resultadoSalvo;
            this.mostrarResultados();
        }
    }
    
    iniciarTeste() {
        this.perguntaAtual = 0;
        this.respostas = {};
        this.mostrarSecao('questionario');
        this.mostrarPergunta();
    }
    
    mostrarSecao(secaoId) {
        // Esconder todas as seções
        document.querySelectorAll('.teste-section').forEach(secao => {
            secao.classList.remove('active');
        });
        
        // Mostrar seção específica
        const secao = document.getElementById(secaoId);
        if (secao) {
            secao.classList.add('active');
        }
    }
    
    mostrarPergunta() {
        if (this.perguntaAtual >= this.perguntas.length) {
            this.finalizarTeste();
            return;
        }
        
        const pergunta = this.perguntas[this.perguntaAtual];
        
        // Atualizar elementos da interface
        document.getElementById('numero-questao').textContent = this.perguntaAtual + 1;
        document.getElementById('texto-questao').textContent = pergunta.texto;
        document.getElementById('progress-text').textContent = `Pergunta ${this.perguntaAtual + 1} de ${this.perguntas.length}`;
        
        // Atualizar barra de progresso
        const progresso = ((this.perguntaAtual + 1) / this.perguntas.length) * 100;
        document.getElementById('progress-fill').style.width = progresso + '%';
        
        // Limpar seleção anterior
        document.querySelectorAll('input[name="resposta"]').forEach(input => {
            input.checked = false;
        });
        
        // Restaurar resposta se existir
        const respostaSalva = this.respostas[pergunta.id];
        if (respostaSalva) {
            const input = document.querySelector(`input[value="${respostaSalva}"]`);
            if (input) {
                input.checked = true;
            }
        }
        
        // Atualizar botões
        this.atualizarBotoes();
    }
    
    salvarResposta(valor) {
        const pergunta = this.perguntas[this.perguntaAtual];
        this.respostas[pergunta.id] = parseInt(valor);
    }
    
    atualizarBotoes() {
        const btnAnterior = document.getElementById('btn-anterior');
        const btnProximo = document.getElementById('btn-proximo');
        
        // Botão anterior
        btnAnterior.disabled = this.perguntaAtual === 0;
        
        // Botão próximo
        this.atualizarBotaoProximo();
    }
    
    atualizarBotaoProximo() {
        const btnProximo = document.getElementById('btn-proximo');
        const pergunta = this.perguntas[this.perguntaAtual];
        const temResposta = this.respostas[pergunta.id] !== undefined;
        
        btnProximo.disabled = !temResposta;
        
        // Atualizar texto do botão
        if (this.perguntaAtual === this.perguntas.length - 1) {
            btnProximo.textContent = 'Finalizar';
        } else {
            btnProximo.textContent = 'Próxima';
        }
    }
    
    perguntaAnterior() {
        if (this.perguntaAtual > 0) {
            this.perguntaAtual--;
            this.mostrarPergunta();
        }
    }
    
    proximaPergunta() {
        if (this.perguntaAtual < this.perguntas.length - 1) {
            this.perguntaAtual++;
            this.mostrarPergunta();
        } else {
            this.finalizarTeste();
        }
    }
    
    finalizarTeste() {
        this.calcularResultados();
        this.salvarResultados();
        this.mostrarResultados();
    }
    
    calcularResultados() {
        // Definir inteligências e suas descrições
        const inteligencias = {
            linguistica: {
                nome: 'Linguística',
                descricao: 'Facilidade com palavras, leitura, escrita e comunicação verbal.'
            },
            logico_matematica: {
                nome: 'Lógico-Matemática',
                descricao: 'Habilidade com números, lógica, padrões e resolução de problemas.'
            },
            espacial: {
                nome: 'Espacial',
                descricao: 'Capacidade de visualizar e manipular objetos no espaço.'
            },
            musical: {
                nome: 'Musical',
                descricao: 'Sensibilidade para ritmos, melodias e sons musicais.'
            },
            corporal_cinestesica: {
                nome: 'Corporal-Cinestésica',
                descricao: 'Habilidade para usar o corpo e coordenação motora.'
            },
            interpessoal: {
                nome: 'Interpessoal',
                descricao: 'Capacidade de entender e se relacionar com outras pessoas.'
            },
            intrapessoal: {
                nome: 'Intrapessoal',
                descricao: 'Autoconhecimento e compreensão dos próprios sentimentos.'
            },
            naturalista: {
                nome: 'Naturalista',
                descricao: 'Interesse e compreensão da natureza e meio ambiente.'
            },
            existencial: {
                nome: 'Existencial',
                descricao: 'Reflexão sobre questões filosóficas e existenciais.'
            }
        };
        
        // Calcular pontuação por inteligência
        const pontuacoes = {};
        const contadores = {};
        
        // Inicializar contadores
        Object.keys(inteligencias).forEach(tipo => {
            pontuacoes[tipo] = 0;
            contadores[tipo] = 0;
        });
        
        // Somar pontuações
        this.perguntas.forEach(pergunta => {
            const resposta = this.respostas[pergunta.id];
            if (resposta) {
                pontuacoes[pergunta.inteligencia] += resposta;
                contadores[pergunta.inteligencia]++;
            }
        });
        
        // Calcular médias e porcentagens
        const resultadosInteligencias = [];
        Object.keys(inteligencias).forEach(tipo => {
            if (contadores[tipo] > 0) {
                const media = pontuacoes[tipo] / contadores[tipo];
                const porcentagem = (media / 4) * 100; // Normalizar para 0-100%
                
                resultadosInteligencias.push({
                    tipo: tipo,
                    nome: inteligencias[tipo].nome,
                    descricao: inteligencias[tipo].descricao,
                    pontuacao: media,
                    porcentagem: porcentagem
                });
            }
        });
        
        // Ordenar por pontuação
        resultadosInteligencias.sort((a, b) => b.pontuacao - a.pontuacao);
        
        this.resultados = {
            inteligencias: resultadosInteligencias,
            dataRealizacao: new Date().toISOString()
        };
    }
    
    async mostrarResultados() {
        this.mostrarSecao('resultados');
        
        // Mostrar inteligências principais
        this.renderizarInteligencias();
        
        // Mostrar carreiras compatíveis
        await this.renderizarCarreiras();
        
        // Gerar gráfico (versão simplificada)
        this.renderizarGrafico();
    }
    
    renderizarInteligencias() {
        const container = document.getElementById('lista-inteligencias');
        if (!container) return;
        
        const top3 = this.resultados.inteligencias.slice(0, 3);
        
        container.innerHTML = top3.map(inteligencia => `
            <div class="inteligencia-item">
                <div class="inteligencia-nome">
                    ${inteligencia.nome}
                    <span class="inteligencia-score">${Utils.formatPercentage(inteligencia.porcentagem)}</span>
                </div>
                <p class="inteligencia-descricao">${inteligencia.descricao}</p>
            </div>
        `).join('');
    }
    
    async renderizarCarreiras() {
        try {
            const response = await fetch('data/carreiras.json');
            const data = await response.json();
            
            // Encontrar carreiras compatíveis
            const carreirasSugeridas = this.encontrarCarreirasCompativeis(data.carreiras);
            
            const container = document.getElementById('lista-carreiras');
            if (!container) return;
            
            container.innerHTML = carreirasSugeridas.map(carreira => `
                <div class="carreira-item">
                    <div class="carreira-nome">${carreira.nome}</div>
                    <div class="carreira-area">${carreira.area}</div>
                    <p class="carreira-descricao">${carreira.descricao}</p>
                    <div class="carreira-match">Compatibilidade: ${carreira.compatibilidade}%</div>
                </div>
            `).join('');
            
        } catch (error) {
            console.error('Erro ao carregar carreiras:', error);
        }
    }
    
    encontrarCarreirasCompativeis(carreiras) {
        const top3Inteligencias = this.resultados.inteligencias.slice(0, 3);
        const carreirasSugeridas = [];
        
        carreiras.forEach(carreira => {
            let compatibilidade = 0;
            let matches = 0;
            
            carreira.inteligencias.forEach(inteligenciaCarreira => {
                const inteligenciaUsuario = top3Inteligencias.find(i => 
                    i.tipo === inteligenciaCarreira
                );
                
                if (inteligenciaUsuario) {
                    compatibilidade += inteligenciaUsuario.porcentagem;
                    matches++;
                }
            });
            
            if (matches > 0) {
                compatibilidade = compatibilidade / matches;
                carreirasSugeridas.push({
                    ...carreira,
                    compatibilidade: Math.round(compatibilidade)
                });
            }
        });
        
        // Ordenar por compatibilidade e retornar top 6
        return carreirasSugeridas
            .sort((a, b) => b.compatibilidade - a.compatibilidade)
            .slice(0, 6);
    }
    
    renderizarGrafico() {
        const container = document.getElementById('grafico-inteligencias');
        if (!container) return;
        
        // Versão simplificada do gráfico com barras
        const top5 = this.resultados.inteligencias.slice(0, 5);
        
        container.innerHTML = `
            <div style="width: 100%; max-width: 500px;">
                ${top5.map(inteligencia => `
                    <div style="margin-bottom: 1rem;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                            <span style="font-weight: 500; color: #1F2937;">${inteligencia.nome}</span>
                            <span style="color: #6366F1; font-weight: 600;">${Utils.formatPercentage(inteligencia.porcentagem)}</span>
                        </div>
                        <div style="background: #E5E7EB; height: 8px; border-radius: 4px; overflow: hidden;">
                            <div style="background: linear-gradient(135deg, #6366F1, #8B5CF6); height: 100%; width: ${inteligencia.porcentagem}%; transition: width 1s ease;"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    salvarResultados() {
        Utils.saveToStorage('teste_vocacional_resultado', this.resultados);
        Utils.saveToStorage('teste_vocacional_respostas', this.respostas);
    }
    
    refazerTeste() {
        Utils.removeFromStorage('teste_vocacional_resultado');
        Utils.removeFromStorage('teste_vocacional_respostas');
        this.respostas = {};
        this.resultados = null;
        this.mostrarSecao('introducao');
    }
    
    compartilharResultado() {
        if (!this.resultados) return;
        
        const top3 = this.resultados.inteligencias.slice(0, 3);
        const texto = `Descobri minhas principais inteligências no VocaçãoJovem:\n\n${top3.map((int, index) => 
            `${index + 1}. ${int.nome}: ${Utils.formatPercentage(int.porcentagem)}`
        ).join('\n')}\n\nFaça você também: ${window.location.origin}`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Meu Resultado do Teste Vocacional',
                text: texto
            });
        } else {
            // Fallback para copiar para clipboard
            navigator.clipboard.writeText(texto).then(() => {
                Utils.showNotification('Resultado copiado para a área de transferência!', 'success');
            }).catch(() => {
                Utils.showNotification('Não foi possível compartilhar o resultado.', 'error');
            });
        }
    }
}

// Inicializar o teste quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.teste-container')) {
        new TesteVocacional();
    }
});

