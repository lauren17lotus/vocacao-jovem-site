// JavaScript para a página de recursos

// Dados dos guias
const guiasData = {
    cursos: {
        titulo: 'Guia de Cursos Superiores',
        conteudo: `
            <h2>Principais Áreas de Conhecimento</h2>
            
            <div style="margin-bottom: 3rem;">
                <h3 style="color: #6366F1; margin-bottom: 1rem;">Ciências Exatas e da Terra</h3>
                <div style="background: #F8FAFC; padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
                    <p><strong>Características:</strong> Cursos que envolvem matemática, física, química e raciocínio lógico.</p>
                    <p><strong>Principais cursos:</strong></p>
                    <ul style="margin-left: 1.5rem; color: #6B7280;">
                        <li>Engenharia (Civil, Mecânica, Elétrica, Computação, etc.)</li>
                        <li>Matemática</li>
                        <li>Física</li>
                        <li>Química</li>
                        <li>Ciência da Computação</li>
                        <li>Sistemas de Informação</li>
                    </ul>
                    <p><strong>Perfil do estudante:</strong> Gosta de números, resolução de problemas, tem raciocínio lógico desenvolvido.</p>
                </div>
            </div>
            
            <div style="margin-bottom: 3rem;">
                <h3 style="color: #6366F1; margin-bottom: 1rem;">Ciências Humanas</h3>
                <div style="background: #F8FAFC; padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
                    <p><strong>Características:</strong> Cursos que estudam o comportamento humano, sociedade e cultura.</p>
                    <p><strong>Principais cursos:</strong></p>
                    <ul style="margin-left: 1.5rem; color: #6B7280;">
                        <li>Psicologia</li>
                        <li>Direito</li>
                        <li>Administração</li>
                        <li>Ciências Sociais</li>
                        <li>História</li>
                        <li>Geografia</li>
                        <li>Filosofia</li>
                        <li>Pedagogia</li>
                    </ul>
                    <p><strong>Perfil do estudante:</strong> Interesse por pessoas, sociedade, gosta de ler e escrever.</p>
                </div>
            </div>
            
            <div style="margin-bottom: 3rem;">
                <h3 style="color: #6366F1; margin-bottom: 1rem;">Ciências Biológicas e da Saúde</h3>
                <div style="background: #F8FAFC; padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
                    <p><strong>Características:</strong> Cursos relacionados à vida, saúde e bem-estar.</p>
                    <p><strong>Principais cursos:</strong></p>
                    <ul style="margin-left: 1.5rem; color: #6B7280;">
                        <li>Medicina</li>
                        <li>Enfermagem</li>
                        <li>Odontologia</li>
                        <li>Farmácia</li>
                        <li>Fisioterapia</li>
                        <li>Biologia</li>
                        <li>Biomedicina</li>
                        <li>Veterinária</li>
                    </ul>
                    <p><strong>Perfil do estudante:</strong> Interesse em ajudar pessoas, gosta de ciências, tem empatia.</p>
                </div>
            </div>
            
            <div style="margin-bottom: 3rem;">
                <h3 style="color: #6366F1; margin-bottom: 1rem;">Linguística, Letras e Artes</h3>
                <div style="background: #F8FAFC; padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
                    <p><strong>Características:</strong> Cursos focados em comunicação, expressão e criatividade.</p>
                    <p><strong>Principais cursos:</strong></p>
                    <ul style="margin-left: 1.5rem; color: #6B7280;">
                        <li>Letras</li>
                        <li>Jornalismo</li>
                        <li>Publicidade e Propaganda</li>
                        <li>Design</li>
                        <li>Artes Visuais</li>
                        <li>Música</li>
                        <li>Teatro</li>
                        <li>Cinema</li>
                    </ul>
                    <p><strong>Perfil do estudante:</strong> Criativo, gosta de se expressar, tem interesse por arte e cultura.</p>
                </div>
            </div>
            
            <div style="background: #E0F2FE; padding: 2rem; border-radius: 12px; border-left: 4px solid #0EA5E9;">
                <h3 style="color: #0F172A; margin-bottom: 1rem;">💡 Dica Importante</h3>
                <p style="color: #475569; margin: 0;">
                    Lembre-se que muitas profissões são interdisciplinares. Por exemplo, um designer pode trabalhar 
                    com tecnologia, um psicólogo pode atuar na área organizacional, e um engenheiro pode empreender. 
                    O importante é escolher uma base sólida que permita diferentes caminhos futuros.
                </p>
            </div>
        `
    },
    
    mercado: {
        titulo: 'Mercado de Trabalho',
        conteudo: `
            <h2>Tendências do Mercado de Trabalho</h2>
            
            <div style="margin-bottom: 3rem;">
                <h3 style="color: #6366F1; margin-bottom: 1rem;">Profissões em Alta</h3>
                <div style="background: #F0FDF4; padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem; border-left: 4px solid #10B981;">
                    <p><strong>Tecnologia:</strong></p>
                    <ul style="margin-left: 1.5rem; color: #6B7280;">
                        <li>Desenvolvedor de Software</li>
                        <li>Cientista de Dados</li>
                        <li>Especialista em Cibersegurança</li>
                        <li>Engenheiro de IA</li>
                        <li>UX/UI Designer</li>
                    </ul>
                    
                    <p><strong>Saúde:</strong></p>
                    <ul style="margin-left: 1.5rem; color: #6B7280;">
                        <li>Enfermeiro Especialista</li>
                        <li>Fisioterapeuta</li>
                        <li>Psicólogo</li>
                        <li>Nutricionista</li>
                    </ul>
                    
                    <p><strong>Sustentabilidade:</strong></p>
                    <ul style="margin-left: 1.5rem; color: #6B7280;">
                        <li>Engenheiro Ambiental</li>
                        <li>Especialista em Energias Renováveis</li>
                        <li>Consultor em Sustentabilidade</li>
                    </ul>
                </div>
            </div>
            
            <div style="margin-bottom: 3rem;">
                <h3 style="color: #6366F1; margin-bottom: 1rem;">Faixas Salariais por Área</h3>
                <div style="background: #F8FAFC; padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem;">
                        <div style="background: white; padding: 1rem; border-radius: 8px;">
                            <h4 style="color: #1F2937; margin-bottom: 0.5rem;">Tecnologia</h4>
                            <p style="color: #10B981; font-weight: 600; margin: 0;">R$ 4.000 - R$ 20.000</p>
                        </div>
                        <div style="background: white; padding: 1rem; border-radius: 8px;">
                            <h4 style="color: #1F2937; margin-bottom: 0.5rem;">Saúde</h4>
                            <p style="color: #10B981; font-weight: 600; margin: 0;">R$ 3.000 - R$ 25.000</p>
                        </div>
                        <div style="background: white; padding: 1rem; border-radius: 8px;">
                            <h4 style="color: #1F2937; margin-bottom: 0.5rem;">Engenharia</h4>
                            <p style="color: #10B981; font-weight: 600; margin: 0;">R$ 5.000 - R$ 15.000</p>
                        </div>
                        <div style="background: white; padding: 1rem; border-radius: 8px;">
                            <h4 style="color: #1F2937; margin-bottom: 0.5rem;">Direito</h4>
                            <p style="color: #10B981; font-weight: 600; margin: 0;">R$ 3.000 - R$ 20.000</p>
                        </div>
                        <div style="background: white; padding: 1rem; border-radius: 8px;">
                            <h4 style="color: #1F2937; margin-bottom: 0.5rem;">Comunicação</h4>
                            <p style="color: #10B981; font-weight: 600; margin: 0;">R$ 2.500 - R$ 10.000</p>
                        </div>
                        <div style="background: white; padding: 1rem; border-radius: 8px;">
                            <h4 style="color: #1F2937; margin-bottom: 0.5rem;">Educação</h4>
                            <p style="color: #10B981; font-weight: 600; margin: 0;">R$ 2.000 - R$ 8.000</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div style="margin-bottom: 3rem;">
                <h3 style="color: #6366F1; margin-bottom: 1rem;">Habilidades do Futuro</h3>
                <div style="background: #FEF3C7; padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem; border-left: 4px solid #F59E0B;">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                        <div>
                            <h4 style="color: #1F2937; margin-bottom: 0.5rem;">Técnicas</h4>
                            <ul style="margin-left: 1rem; color: #6B7280;">
                                <li>Programação</li>
                                <li>Análise de Dados</li>
                                <li>Design Thinking</li>
                                <li>Inteligência Artificial</li>
                            </ul>
                        </div>
                        <div>
                            <h4 style="color: #1F2937; margin-bottom: 0.5rem;">Comportamentais</h4>
                            <ul style="margin-left: 1rem; color: #6B7280;">
                                <li>Adaptabilidade</li>
                                <li>Criatividade</li>
                                <li>Pensamento Crítico</li>
                                <li>Inteligência Emocional</li>
                            </ul>
                        </div>
                        <div>
                            <h4 style="color: #1F2937; margin-bottom: 0.5rem;">Sociais</h4>
                            <ul style="margin-left: 1rem; color: #6B7280;">
                                <li>Comunicação</li>
                                <li>Colaboração</li>
                                <li>Liderança</li>
                                <li>Empatia</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            
            <div style="background: #FEE2E2; padding: 2rem; border-radius: 12px; border-left: 4px solid #EF4444;">
                <h3 style="color: #0F172A; margin-bottom: 1rem;">⚠️ Atenção</h3>
                <p style="color: #475569; margin: 0;">
                    Os salários podem variar significativamente baseados em experiência, localização, 
                    tamanho da empresa e especialização. Use essas informações como referência, 
                    mas sempre pesquise dados atualizados para sua região específica.
                </p>
            </div>
        `
    },
    
    dicas: {
        titulo: 'Dicas de Carreira',
        conteudo: `
            <h2>Conselhos para Jovens Profissionais</h2>
            
            <div style="margin-bottom: 3rem;">
                <h3 style="color: #6366F1; margin-bottom: 1rem;">1. Autoconhecimento é Fundamental</h3>
                <div style="background: #F8FAFC; padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
                    <ul style="margin-left: 1.5rem; color: #6B7280;">
                        <li>Identifique seus valores pessoais e profissionais</li>
                        <li>Reconheça suas habilidades naturais e áreas de interesse</li>
                        <li>Entenda seu estilo de personalidade e preferências de trabalho</li>
                        <li>Faça testes vocacionais e exercícios de reflexão</li>
                        <li>Peça feedback de pessoas próximas sobre seus pontos fortes</li>
                    </ul>
                </div>
            </div>
            
            <div style="margin-bottom: 3rem;">
                <h3 style="color: #6366F1; margin-bottom: 1rem;">2. Explore Antes de Decidir</h3>
                <div style="background: #F8FAFC; padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
                    <ul style="margin-left: 1.5rem; color: #6B7280;">
                        <li>Converse com profissionais de diferentes áreas</li>
                        <li>Faça estágios ou trabalhos voluntários</li>
                        <li>Participe de feiras de profissões e eventos da área</li>
                        <li>Assista a palestras e webinars sobre carreiras</li>
                        <li>Visite empresas e universidades</li>
                    </ul>
                </div>
            </div>
            
            <div style="margin-bottom: 3rem;">
                <h3 style="color: #6366F1; margin-bottom: 1rem;">3. Desenvolva Habilidades Complementares</h3>
                <div style="background: #F8FAFC; padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
                    <ul style="margin-left: 1.5rem; color: #6B7280;">
                        <li>Aprenda idiomas, especialmente inglês</li>
                        <li>Desenvolva habilidades digitais básicas</li>
                        <li>Pratique comunicação oral e escrita</li>
                        <li>Cultive inteligência emocional</li>
                        <li>Mantenha-se atualizado com tendências da sua área</li>
                    </ul>
                </div>
            </div>
            
            <div style="margin-bottom: 3rem;">
                <h3 style="color: #6366F1; margin-bottom: 1rem;">4. Construa sua Rede de Contatos</h3>
                <div style="background: #F8FAFC; padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
                    <ul style="margin-left: 1.5rem; color: #6B7280;">
                        <li>Participe de eventos e grupos da sua área de interesse</li>
                        <li>Use redes sociais profissionais como LinkedIn</li>
                        <li>Mantenha contato com professores e colegas</li>
                        <li>Seja genuíno nos relacionamentos profissionais</li>
                        <li>Ofereça ajuda antes de pedir favores</li>
                    </ul>
                </div>
            </div>
            
            <div style="margin-bottom: 3rem;">
                <h3 style="color: #6366F1; margin-bottom: 1rem;">5. Planeje, mas Seja Flexível</h3>
                <div style="background: #F8FAFC; padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
                    <ul style="margin-left: 1.5rem; color: #6B7280;">
                        <li>Defina metas de curto, médio e longo prazo</li>
                        <li>Esteja aberto a mudanças e novas oportunidades</li>
                        <li>Veja os "desvios" como aprendizado, não fracasso</li>
                        <li>Reavalie seus objetivos periodicamente</li>
                        <li>Mantenha um plano B sempre em mente</li>
                    </ul>
                </div>
            </div>
            
            <div style="margin-bottom: 3rem;">
                <h3 style="color: #6366F1; margin-bottom: 1rem;">6. Invista em Educação Continuada</h3>
                <div style="background: #F8FAFC; padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
                    <ul style="margin-left: 1.5rem; color: #6B7280;">
                        <li>Faça cursos online e presenciais</li>
                        <li>Leia livros e artigos da sua área</li>
                        <li>Participe de workshops e treinamentos</li>
                        <li>Considere especializações e pós-graduação</li>
                        <li>Aprenda com mentores e profissionais experientes</li>
                    </ul>
                </div>
            </div>
            
            <div style="background: #DBEAFE; padding: 2rem; border-radius: 12px; border-left: 4px solid #3B82F6;">
                <h3 style="color: #0F172A; margin-bottom: 1rem;">💡 Lembre-se</h3>
                <p style="color: #475569; margin: 0;">
                    Sua carreira é uma jornada, não um destino. É normal mudar de direção, 
                    descobrir novas paixões e evoluir profissionalmente. O importante é 
                    manter-se curioso, aberto ao aprendizado e fiel aos seus valores.
                </p>
            </div>
        `
    }
};

// Funções para mostrar guias
function mostrarGuia(tipo) {
    const guiasSection = document.querySelector('.guias-section');
    const guiaContentSection = document.querySelector('.guia-content-section');
    const guiaContent = document.getElementById('guia-content');
    
    if (guiasData[tipo]) {
        guiaContent.innerHTML = `
            <h1 style="color: #1F2937; margin-bottom: 2rem;">${guiasData[tipo].titulo}</h1>
            ${guiasData[tipo].conteudo}
        `;
        
        guiasSection.style.display = 'none';
        guiaContentSection.style.display = 'block';
        
        // Scroll para o topo
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function voltarGuias() {
    const guiasSection = document.querySelector('.guias-section');
    const guiaContentSection = document.querySelector('.guia-content-section');
    
    guiasSection.style.display = 'block';
    guiaContentSection.style.display = 'none';
    
    // Scroll para a seção de guias
    guiasSection.scrollIntoView({ behavior: 'smooth' });
}

// Funções para ferramentas
function abrirCalculadora() {
    Utils.showNotification('Calculadora de Compatibilidade em desenvolvimento!', 'info');
    // Aqui seria implementada a calculadora de compatibilidade
    // Por enquanto, redireciona para o teste vocacional
    setTimeout(() => {
        window.location.href = 'teste-vocacional.html';
    }, 2000);
}

function abrirPlanejador() {
    Utils.showNotification('Planejador de Carreira em desenvolvimento!', 'info');
    // Aqui seria implementado o planejador de carreira
    // Por enquanto, mostra uma mensagem
    setTimeout(() => {
        alert('O Planejador de Carreira estará disponível em breve. Por enquanto, recomendamos fazer o teste vocacional e explorar as carreiras sugeridas.');
    }, 2000);
}

function abrirSimulador() {
    Utils.showNotification('Simulador de Salários em desenvolvimento!', 'info');
    // Aqui seria implementado o simulador de salários
    // Por enquanto, redireciona para a página de carreiras
    setTimeout(() => {
        window.location.href = 'carreiras.html';
    }, 2000);
}

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    // Adicionar animações aos cards
    const cards = document.querySelectorAll('.guia-card, .ferramenta-card, .link-categoria');
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

