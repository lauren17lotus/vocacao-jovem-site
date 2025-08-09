// JavaScript para a página de carreiras

class CarreirasManager {
    constructor() {
        this.carreiras = [];
        this.carreirasFiltradas = [];
        this.filtros = {
            area: '',
            busca: ''
        };
        
        this.init();
    }
    
    async init() {
        await this.carregarCarreiras();
        this.setupEventListeners();
        this.renderizarCarreiras();
    }
    
    async carregarCarreiras() {
        try {
            const response = await fetch('data/carreiras.json');
            const data = await response.json();
            this.carreiras = data.carreiras;
            this.carreirasFiltradas = [...this.carreiras];
        } catch (error) {
            console.error('Erro ao carregar carreiras:', error);
            Utils.showNotification('Erro ao carregar carreiras. Tente novamente.', 'error');
        }
    }
    
    setupEventListeners() {
        // Filtros
        const filtroArea = document.getElementById('filtro-area');
        const filtroBusca = document.getElementById('filtro-busca');
        const btnLimpar = document.getElementById('limpar-filtros');
        
        if (filtroArea) {
            filtroArea.addEventListener('change', (e) => {
                this.filtros.area = e.target.value;
                this.aplicarFiltros();
            });
        }
        
        if (filtroBusca) {
            filtroBusca.addEventListener('input', Utils.debounce((e) => {
                this.filtros.busca = e.target.value.toLowerCase();
                this.aplicarFiltros();
            }, 300));
        }
        
        if (btnLimpar) {
            btnLimpar.addEventListener('click', () => {
                this.limparFiltros();
            });
        }
        
        // Modal
        const modal = document.getElementById('modal-carreira');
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
    
    aplicarFiltros() {
        this.carreirasFiltradas = this.carreiras.filter(carreira => {
            const matchArea = !this.filtros.area || carreira.area === this.filtros.area;
            const matchBusca = !this.filtros.busca || 
                carreira.nome.toLowerCase().includes(this.filtros.busca) ||
                carreira.descricao.toLowerCase().includes(this.filtros.busca) ||
                carreira.area.toLowerCase().includes(this.filtros.busca);
            
            return matchArea && matchBusca;
        });
        
        this.renderizarCarreiras();
    }
    
    limparFiltros() {
        this.filtros = { area: '', busca: '' };
        
        const filtroArea = document.getElementById('filtro-area');
        const filtroBusca = document.getElementById('filtro-busca');
        
        if (filtroArea) filtroArea.value = '';
        if (filtroBusca) filtroBusca.value = '';
        
        this.carreirasFiltradas = [...this.carreiras];
        this.renderizarCarreiras();
    }
    
    renderizarCarreiras() {
        const container = document.getElementById('carreiras-grid');
        const loading = document.getElementById('loading');
        const noResults = document.getElementById('no-results');
        
        if (!container) return;
        
        // Mostrar loading
        if (loading) loading.style.display = 'block';
        if (noResults) noResults.style.display = 'none';
        container.innerHTML = '';
        
        // Simular delay de carregamento
        setTimeout(() => {
            if (loading) loading.style.display = 'none';
            
            if (this.carreirasFiltradas.length === 0) {
                if (noResults) noResults.style.display = 'block';
                return;
            }
            
            container.innerHTML = this.carreirasFiltradas.map(carreira => 
                this.criarCardCarreira(carreira)
            ).join('');
            
            // Adicionar event listeners para os cards
            this.adicionarEventListenersCards();
            
        }, 300);
    }
    
    criarCardCarreira(carreira) {
        return `
            <div class="carreira-card" data-carreira-id="${carreira.id}">
                <div class="carreira-header">
                    <div>
                        <div class="carreira-nome">${carreira.nome}</div>
                    </div>
                    <div class="carreira-area">${carreira.area}</div>
                </div>
                
                <p class="carreira-descricao">${carreira.descricao}</p>
                
                <div class="carreira-info">
                    <div class="info-item">
                        <div class="info-label">Mercado</div>
                        <div class="info-value">${this.avaliarMercado(carreira.mercado)}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Salário</div>
                        <div class="info-value">${carreira.salario}</div>
                    </div>
                </div>
                
                <div class="carreira-habilidades">
                    <div class="habilidades-lista">
                        ${carreira.habilidades.slice(0, 3).map(habilidade => 
                            `<span class="habilidade-tag">${habilidade}</span>`
                        ).join('')}
                        ${carreira.habilidades.length > 3 ? 
                            `<span class="habilidade-tag">+${carreira.habilidades.length - 3}</span>` : ''
                        }
                    </div>
                </div>
                
                <div class="carreira-actions">
                    <button class="btn-detalhes" data-carreira-id="${carreira.id}">
                        Ver Detalhes
                    </button>
                </div>
            </div>
        `;
    }
    
    avaliarMercado(mercadoTexto) {
        if (mercadoTexto.toLowerCase().includes('excelente')) return 'Excelente';
        if (mercadoTexto.toLowerCase().includes('bom')) return 'Bom';
        if (mercadoTexto.toLowerCase().includes('limitado')) return 'Limitado';
        return 'Variável';
    }
    
    adicionarEventListenersCards() {
        const cards = document.querySelectorAll('.carreira-card');
        const botoes = document.querySelectorAll('.btn-detalhes');
        
        cards.forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.classList.contains('btn-detalhes')) {
                    const carreiraId = parseInt(card.dataset.carreiraId);
                    this.mostrarDetalhes(carreiraId);
                }
            });
        });
        
        botoes.forEach(botao => {
            botao.addEventListener('click', (e) => {
                e.stopPropagation();
                const carreiraId = parseInt(botao.dataset.carreiraId);
                this.mostrarDetalhes(carreiraId);
            });
        });
    }
    
    mostrarDetalhes(carreiraId) {
        const carreira = this.carreiras.find(c => c.id === carreiraId);
        if (!carreira) return;
        
        const modal = document.getElementById('modal-carreira');
        const modalBody = document.getElementById('modal-body');
        
        if (!modal || !modalBody) return;
        
        modalBody.innerHTML = this.criarConteudoModal(carreira);
        modal.style.display = 'block';
        
        // Prevenir scroll do body
        document.body.style.overflow = 'hidden';
    }
    
    criarConteudoModal(carreira) {
        return `
            <div style="padding: 2rem;">
                <div style="margin-bottom: 2rem;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
                        <h2 style="color: #1F2937; margin: 0;">${carreira.nome}</h2>
                        <span style="background: linear-gradient(135deg, #6366F1, #8B5CF6); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.9rem; font-weight: 500;">
                            ${carreira.area}
                        </span>
                    </div>
                    <p style="color: #6B7280; font-size: 1.1rem; line-height: 1.6; margin: 0;">
                        ${carreira.descricao}
                    </p>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;">
                    <div style="background: #F8FAFC; padding: 1.5rem; border-radius: 12px; text-align: center;">
                        <h4 style="color: #1F2937; margin-bottom: 0.5rem;">Mercado de Trabalho</h4>
                        <p style="color: #6B7280; margin: 0; font-size: 0.95rem;">${carreira.mercado}</p>
                    </div>
                    <div style="background: #F8FAFC; padding: 1.5rem; border-radius: 12px; text-align: center;">
                        <h4 style="color: #1F2937; margin-bottom: 0.5rem;">Faixa Salarial</h4>
                        <p style="color: #6B7280; margin: 0; font-weight: 600;">${carreira.salario}</p>
                    </div>
                </div>
                
                <div style="margin-bottom: 2rem;">
                    <h3 style="color: #1F2937; margin-bottom: 1rem;">Habilidades Necessárias</h3>
                    <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
                        ${carreira.habilidades.map(habilidade => 
                            `<span style="background: #E0E7FF; color: #6366F1; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.9rem; font-weight: 500;">
                                ${habilidade}
                            </span>`
                        ).join('')}
                    </div>
                </div>
                
                <div style="margin-bottom: 2rem;">
                    <h3 style="color: #1F2937; margin-bottom: 1rem;">Inteligências Relacionadas</h3>
                    <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
                        ${carreira.inteligencias.map(inteligencia => 
                            `<span style="background: #D1FAE5; color: #059669; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.9rem; font-weight: 500;">
                                ${this.formatarInteligencia(inteligencia)}
                            </span>`
                        ).join('')}
                    </div>
                </div>
                
                <div style="text-align: center; padding-top: 1rem; border-top: 1px solid #E5E7EB;">
                    <p style="color: #6B7280; margin-bottom: 1.5rem;">
                        Interessado nesta carreira? Faça nosso teste vocacional para descobrir sua compatibilidade.
                    </p>
                    <a href="teste-vocacional.html" class="btn btn-primary">
                        Fazer Teste Vocacional
                    </a>
                </div>
            </div>
        `;
    }
    
    formatarInteligencia(inteligencia) {
        const nomes = {
            'linguistica': 'Linguística',
            'logico_matematica': 'Lógico-Matemática',
            'espacial': 'Espacial',
            'musical': 'Musical',
            'corporal_cinestesica': 'Corporal-Cinestésica',
            'interpessoal': 'Interpessoal',
            'intrapessoal': 'Intrapessoal',
            'naturalista': 'Naturalista',
            'existencial': 'Existencial'
        };
        
        return nomes[inteligencia] || inteligencia;
    }
    
    fecharModal() {
        const modal = document.getElementById('modal-carreira');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
}

// Inicializar quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.carreiras-grid')) {
        new CarreirasManager();
    }
});

