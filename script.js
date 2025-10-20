// Classe principal para gerenciar o RSS Viewer
class RSSViewer {
    constructor() {
        this.incidents = [];
        this.filteredIncidents = [];
        this.currentView = 'timeline';
        this.lastUpdateTime = null;
        this.previousIncidents = [];
        this.refreshInterval = null;
        this.isRefreshing = false;
        this.init();
    }

    async init() {
        await this.loadRSSData();
        this.setupEventListeners();
        this.renderIncidents();
        this.updateStats();
        this.updateOverallStatus();
        this.startAutoRefresh();
        this.createNotificationSound();
    }

    // Carrega os dados do RSS (simulando carregamento do arquivo local)
    async loadRSSData() {
        try {
            // Simulando o carregamento dos dados do RSS
            const rssData = await this.parseRSSFile();
            
            // Detecta mudanças antes de atualizar
            this.detectChanges(rssData);
            
            this.previousIncidents = [...this.incidents];
            this.incidents = rssData;
            this.filteredIncidents = [...this.incidents];
            this.lastUpdateTime = new Date();
            
        } catch (error) {
            console.error('Erro ao carregar dados RSS:', error);
            this.showError('Erro ao carregar os dados do RSS');
        }
    }

    // Simula o parse do arquivo RSS (em produção, você faria uma requisição real)
    async parseRSSFile() {
        // Dados extraídos do arquivo RSS
        const incidents = [
            {
                title: "Service impact: Increased Error Rates and Latencies",
                description: "Service recovery across all AWS services continues to improve. We continue to reduce throttles for new EC2 Instance launches in the US-EAST-1 Region that were put in place to help mitigate impact. Lambda invocation errors have fully recovered and function errors continue to improve. We have scaled up the rate of polling SQS queues via Lambda Event Source Mappings to pre-event levels. We will provide another update by 1:45 PM PDT.",
                pubDate: "Mon, 20 Oct 2025 13:03:02 PDT",
                status: "Service impact",
                guid: "multipleservices-us-east-1_1760990582"
            },
            {
                title: "Service impact: Increased Error Rates and Latencies",
                description: "We continue to observe recovery across all AWS services, and instance launches are succeeding across multiple Availability Zones in the US-EAST-1 Regions. For Lambda, customers may face intermittent function errors for functions making network requests to other services or systems as we work to address residual network connectivity issues. To recover Lambda's invocation errors, we slowed down the rate of SQS polling via Lambda Event Source Mappings. We are now increasing the rate of SQS polling as we experience more successful invocations and reduced function errors. We will provide another update by 1:00 PM PDT.",
                pubDate: "Mon, 20 Oct 2025 12:15:06 PDT",
                status: "Service impact",
                guid: "multipleservices-us-east-1_1760987706"
            },
            {
                title: "Service degradation: Increased Error Rates and Latencies",
                description: "Our mitigations to resolve launch failures for new EC2 instances continue to progress and we are seeing increased launches of new EC2 instances and decreasing networking connectivity issues in the US-EAST-1 Region. We are also experiencing significant improvements to Lambda invocation errors, especially when creating new execution environments (including for Lambda@Edge invocations). We will provide an update by 12:00 PM PDT.",
                pubDate: "Mon, 20 Oct 2025 11:22:28 PDT",
                status: "Service degradation",
                guid: "multipleservices-us-east-1_1760984548"
            },
            {
                title: "Service degradation: Increased Error Rates and Latencies",
                description: "Our mitigations to resolve launch failures for new EC2 instances are progressing and the internal subsystems of EC2 are now showing early signs of recovering in a few Availability Zones (AZs) in the US-EAST-1 Region. We are applying mitigations to the remaining AZs at which point we expect launch errors and network connectivity issues to subside. We will provide an update by 11:30 AM PDT.",
                pubDate: "Mon, 20 Oct 2025 10:38:00 PDT",
                status: "Service degradation",
                guid: "multipleservices-us-east-1_1760981880"
            },
            {
                title: "Service degradation: Increased Error Rates and Latencies",
                description: "We continue to apply mitigation steps for network load balancer health and recovering connectivity for most AWS services. Lambda is experiencing function invocation errors because an internal subsystem was impacted by the network load balancer health checks. We are taking steps to recover this internal Lambda system. For EC2 launch instance failures, we are in the process of validating a fix and will deploy to the first AZ as soon as we have confidence we can do so safely. We will provide an update by 10:45 AM PDT.",
                pubDate: "Mon, 20 Oct 2025 10:03:05 PDT",
                status: "Service degradation",
                guid: "multipleservices-us-east-1_1760979785"
            },
            {
                title: "Service degradation: Increased Error Rates and Latencies",
                description: "We have taken additional mitigation steps to aid the recovery of the underlying internal subsystem responsible for monitoring the health of our network load balancers and are now seeing connectivity and API recovery for AWS services. We have also identified and are applying next steps to mitigate throttling of new EC2 instance launches. We will provide an update by 10:00 AM PDT.",
                pubDate: "Mon, 20 Oct 2025 09:13:47 PDT",
                status: "Service degradation",
                guid: "multipleservices-us-east-1_1760976827"
            },
            {
                title: "Service degradation: Increased Error Rates and Latencies",
                description: "We have narrowed down the source of the network connectivity issues that impacted AWS Services. The root cause is an underlying internal subsystem responsible for monitoring the health of our network load balancers. We are throttling requests for new EC2 instance launches to aid recovery and actively working on mitigations.",
                pubDate: "Mon, 20 Oct 2025 08:43:00 PDT",
                status: "Service degradation",
                guid: "multipleservices-us-east-1_1760974980"
            },
            {
                title: "Service degradation: Increased Error Rates and Latencies",
                description: "We continue to investigate the root cause for the network connectivity issues that are impacting AWS services such as DynamoDB, SQS, and Amazon Connect in the US-EAST-1 Region. We have identified that the issue originated from within the EC2 internal network. We continue to investigate and identify mitigations.",
                pubDate: "Mon, 20 Oct 2025 08:04:44 PDT",
                status: "Service degradation",
                guid: "multipleservices-us-east-1_1760972684"
            },
            {
                title: "Service degradation: Increased Error Rates and Latencies",
                description: "We have confirmed multiple AWS services experienced network connectivity issues in the US-EAST-1 Region. We are seeing early signs of recovery for the connectivity issues and are continuing to investigate the root cause.",
                pubDate: "Mon, 20 Oct 2025 07:29:39 PDT",
                status: "Service degradation",
                guid: "multipleservices-us-east-1_1760970579"
            },
            {
                title: "Service degradation: Increased Error Rates and Latencies",
                description: "We can confirm significant API errors and connectivity issues across multiple services in the US-EAST-1 Region. We are investigating and will provide further update in 30 minutes or soon if we have additional information.",
                pubDate: "Mon, 20 Oct 2025 07:14:00 PDT",
                status: "Service degradation",
                guid: "multipleservices-us-east-1_1760969640"
            },
            {
                title: "Service impact: Increased Error Rates and Latencies",
                description: "We have applied multiple mitigations across multiple Availability Zones (AZs) in US-EAST-1 and are still experiencing elevated errors for new EC2 instance launches. We are rate limiting new instance launches to aid recovery. We will provide an update at 7:30 AM PDT or sooner if we have additional information.",
                pubDate: "Mon, 20 Oct 2025 06:42:06 PDT",
                status: "Service impact",
                guid: "multipleservices-us-east-1_1760967726"
            },
            {
                title: "Service impact: Increased Error Rates and Latencies",
                description: "We are making progress on resolving the issue with new EC2 instance launches in the US-EAST-1 Region and are now able to successfully launch new instances in some Availability Zones. We are applying similar mitigations to the remaining impacted Availability Zones to restore new instance launches. As we continue to make progress, customers will see an increasing number of successful new EC2 launches. We continue to recommend that customers launch new EC2 Instance launches that are not targeted to a specific Availability Zone (AZ) so that EC2 has flexibility in selecting the appropriate AZ.\n\nWe also wanted to share that we are continuing to successfully process the backlog of events for both EventBridge and Cloudtrail. New events published to these services are being delivered normally and are not experiencing elevated delivery latencies.\n\nWe will provide an update by 6:30 AM PDT or sooner if we have additional information to share.",
                pubDate: "Mon, 20 Oct 2025 05:48:55 PDT",
                status: "Service impact",
                guid: "multipleservices-us-east-1_1760964535"
            },
            {
                title: "Service impact: Increased Error Rates and Latencies",
                description: "We confirm that we have now recovered processing of SQS queues via Lambda Event Source Mappings. We are now working through processing the backlog of SQS messages in Lambda queues.",
                pubDate: "Mon, 20 Oct 2025 05:10:38 PDT",
                status: "Service impact",
                guid: "multipleservices-us-east-1_1760962238"
            },
            {
                title: "Service impact: Increased Error Rates and Latencies",
                description: "We continue to work to fully restore new EC2 launches in US-EAST-1. We recommend EC2 Instance launches that are not targeted to a specific Availability Zone (AZ) so that EC2 has flexibility in selecting the appropriate AZ. The impairment in new EC2 launches also affects services such as RDS, ECS, and Glue. We also recommend that Auto Scaling Groups are configured to use multiple AZs so that Auto Scaling can manage EC2 instance launches automatically.\n\nWe are pursuing further mitigation steps to recover Lambda's polling delays for Event Source Mappings for SQS. AWS features that depend on Lambda's SQS polling capabilities such as Organization policy updates are also experiencing elevated processing times. We will provide an update by 5:30 AM PDT.",
                pubDate: "Mon, 20 Oct 2025 04:48:45 PDT",
                status: "Service impact",
                guid: "multipleservices-us-east-1_1760960925"
            },
            {
                title: "Service impact: Increased Error Rates and Latencies",
                description: "We are continuing to work towards full recovery for EC2 launch errors, which may manifest as an Insufficient Capacity Error. Additionally, we continue to work toward mitigation for elevated polling delays for Lambda, specifically for Lambda Event Source Mappings for SQS. We will provide an update by 5:00 AM PDT.",
                pubDate: "Mon, 20 Oct 2025 04:08:00 PDT",
                status: "Service impact",
                guid: "multipleservices-us-east-1_1760958480"
            },
            {
                title: "Service impact: Increased Error Rates and Latencies",
                description: "The underlying DNS issue has been fully mitigated, and most AWS Service operations are succeeding normally now. Some requests may be throttled while we work toward full resolution. Additionally, some services are continuing to work through a backlog of events such as Cloudtrail and Lambda. While most operations are recovered, requests to launch new EC2 instances (or services that launch EC2 instances such as ECS) in the US-EAST-1 Region are still experiencing increased error rates. We continue to work toward full resolution. If you are still experiencing an issue resolving the DynamoDB service endpoints in US-EAST-1, we recommend flushing your DNS caches. We will provide an update by 4:15 AM, or sooner if we have additional information to share.",
                pubDate: "Mon, 20 Oct 2025 03:35:37 PDT",
                status: "Service impact",
                guid: "multipleservices-us-east-1_1760956537"
            },
            {
                title: "Service impact: Increased Error Rates and Latencies",
                description: "We continue to observe recovery across most of the affected AWS Services. We can confirm global services and features that rely on US-EAST-1 have also recovered. We continue to work towards full resolution and will provide updates as we have more information to share.",
                pubDate: "Mon, 20 Oct 2025 03:03:49 PDT",
                status: "Service impact",
                guid: "multipleservices-us-east-1_1760954629"
            },
            {
                title: "Service degradation: Increased Error Rates and Latencies",
                description: "We are seeing significant signs of recovery. Most requests should now be succeeding. We continue to work through a backlog of queued requests. We will continue to provide additional information.",
                pubDate: "Mon, 20 Oct 2025 02:27:33 PDT",
                status: "Service degradation",
                guid: "multipleservices-us-east-1_1760952453"
            },
            {
                title: "Service disruption: Increased Error Rates and Latencies",
                description: "We have applied initial mitigations and we are observing early signs of recovery for some impacted AWS Services. During this time, requests may continue to fail as we work toward full resolution. We recommend customers retry failed requests. While requests begin succeeding, there may be additional latency and some services will have a backlog of work to work through, which may take additional time to fully process. We will continue to provide updates as we have more information to share, or by 3:15 AM.",
                pubDate: "Mon, 20 Oct 2025 02:22:48 PDT",
                status: "Service disruption",
                guid: "multipleservices-us-east-1_1760952168"
            },
            {
                title: "Service disruption: Increased Error Rates and Latencies",
                description: "We have identified a potential root cause for error rates for the DynamoDB APIs in the US-EAST-1 Region. Based on our investigation, the issue appears to be related to DNS resolution of the DynamoDB API endpoint in US-EAST-1. We are working on multiple parallel paths to accelerate recovery. This issue also affects other AWS Services in the US-EAST-1 Region. Global services or features that rely on US-EAST-1 endpoints such as IAM updates and DynamoDB Global tables may also be experiencing issues. During this time, customers may be unable to create or update Support Cases. We recommend customers continue to retry any failed requests. We will continue to provide updates as we have more information to share, or by 2:45 AM.",
                pubDate: "Mon, 20 Oct 2025 02:01:01 PDT",
                status: "Service disruption",
                guid: "multipleservices-us-east-1_1760950861"
            },
            {
                title: "Service disruption: Increased Error Rates and Latencies",
                description: "We can confirm significant error rates for requests made to the DynamoDB endpoint in the US-EAST-1 Region. This issue also affects other AWS Services in the US-EAST-1 Region as well. During this time, customers may be unable to create or update Support Cases. Engineers were immediately engaged and are actively working on both mitigating the issue, and fully understanding the root cause. We will continue to provide updates as we have more information to share, or by 2:00 AM.",
                pubDate: "Mon, 20 Oct 2025 01:26:41 PDT",
                status: "Service disruption",
                guid: "multipleservices-us-east-1_1760948801"
            },
            {
                title: "Service degradation: Increased Error Rates and Latencies",
                description: "We can confirm increased error rates and latencies for multiple AWS Services in the US-EAST-1 Region. This issue may also be affecting Case Creation through the AWS Support Center or the Support API. We are actively engaged and working to both mitigate the issue and understand root cause. We will provide an update in 45 minutes, or sooner if we have additional information to share.",
                pubDate: "Mon, 20 Oct 2025 00:51:09 PDT",
                status: "Service degradation",
                guid: "multipleservices-us-east-1_1760946669"
            },
            {
                title: "Service impact: Increased Error Rates and Latencies",
                description: "We are investigating increased error rates and latencies for multiple AWS services in the US-EAST-1 Region. We will provide another update in the next 30-45 minutes.",
                pubDate: "Mon, 20 Oct 2025 00:11:00 PDT",
                status: "Service impact",
                guid: "multipleservices-us-east-1_1760944260"
            }
        ];

        return incidents;
    }

    // Configura os event listeners
    setupEventListeners() {
        // Busca
        const searchInput = document.getElementById('search-input');
        searchInput.addEventListener('input', (e) => {
            this.filterIncidents();
        });

        // Filtro de status
        const statusFilter = document.getElementById('status-filter');
        statusFilter.addEventListener('change', (e) => {
            this.filterIncidents();
        });

        // Ordenação
        const sortSelect = document.getElementById('sort-select');
        sortSelect.addEventListener('change', (e) => {
            this.sortIncidents(e.target.value);
        });

        // Toggle de visualização
        const toggleButtons = document.querySelectorAll('.toggle-btn');
        toggleButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.toggleView(e.target.dataset.view);
            });
        });

        // Botão de refresh manual
        const refreshBtn = document.getElementById('refresh-btn');
        refreshBtn.addEventListener('click', () => {
            this.refreshData();
        });

        // Botão de teste de notificação
        const testNotificationBtn = document.getElementById('test-notification-btn');
        testNotificationBtn.addEventListener('click', () => {
            this.testNotification();
        });
    }

    // Filtra os incidentes baseado na busca e status
    filterIncidents() {
        const searchTerm = document.getElementById('search-input').value.toLowerCase();
        const statusFilter = document.getElementById('status-filter').value;

        this.filteredIncidents = this.incidents.filter(incident => {
            const matchesSearch = !searchTerm || 
                incident.title.toLowerCase().includes(searchTerm) ||
                incident.description.toLowerCase().includes(searchTerm);
            
            const matchesStatus = !statusFilter || incident.status === statusFilter;
            
            return matchesSearch && matchesStatus;
        });

        this.renderIncidents();
        this.updateStats();
    }

    // Ordena os incidentes
    sortIncidents(sortBy) {
        this.filteredIncidents.sort((a, b) => {
            const dateA = new Date(a.pubDate);
            const dateB = new Date(b.pubDate);
            
            return sortBy === 'newest' ? dateB - dateA : dateA - dateB;
        });

        this.renderIncidents();
    }

    // Alterna entre visualizações
    toggleView(view) {
        this.currentView = view;
        
        // Atualiza botões ativos
        document.querySelectorAll('.toggle-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-view="${view}"]`).classList.add('active');
        
        // Atualiza classes CSS
        const incidentsList = document.getElementById('incidents-list');
        incidentsList.className = `incidents-list ${view}-view`;
        
        this.renderIncidents();
    }

    // Renderiza os incidentes na tela
    renderIncidents() {
        const incidentsList = document.getElementById('incidents-list');
        
        if (this.filteredIncidents.length === 0) {
            incidentsList.innerHTML = '<div class="loading">Nenhum incidente encontrado</div>';
            return;
        }

        incidentsList.innerHTML = this.filteredIncidents.map(incident => {
            const formattedDate = this.formatDate(incident.pubDate);
            const statusClass = incident.status.toLowerCase().replace(' ', '-');
            
            return `
                <div class="incident-item ${statusClass}">
                    <div class="incident-header">
                        <h3 class="incident-title">${incident.title}</h3>
                        <span class="incident-time">${formattedDate}</span>
                    </div>
                    <div class="incident-description">${incident.description}</div>
                    <div class="incident-status ${statusClass}">${incident.status}</div>
                </div>
            `;
        }).join('');
    }

    // Atualiza as estatísticas
    updateStats() {
        const totalIncidents = this.incidents.length;
        const activeIncidents = this.incidents.filter(incident => 
            incident.status === 'Service disruption' || 
            incident.status === 'Service degradation'
        ).length;
        const resolvedIncidents = this.incidents.filter(incident => 
            incident.status === 'Service impact'
        ).length;

        document.getElementById('total-incidents').textContent = totalIncidents;
        document.getElementById('active-incidents').textContent = activeIncidents;
        document.getElementById('resolved-incidents').textContent = resolvedIncidents;
    }

    // Atualiza o status geral
    updateOverallStatus() {
        const statusBadge = document.getElementById('overall-status');
        const lastIncident = this.incidents[0]; // Mais recente
        
        if (lastIncident) {
            if (lastIncident.status === 'Service disruption') {
                statusBadge.textContent = 'Disrupção Ativa';
                statusBadge.className = 'status-badge active';
            } else if (lastIncident.status === 'Service degradation') {
                statusBadge.textContent = 'Degradação Ativa';
                statusBadge.className = 'status-badge active';
            } else {
                statusBadge.textContent = 'Recuperação em Andamento';
                statusBadge.className = 'status-badge resolved';
            }
        } else {
            statusBadge.textContent = 'Status Desconhecido';
            statusBadge.className = 'status-badge loading';
        }

        // Atualiza última atualização
        document.getElementById('last-update').textContent = new Date().toLocaleString('pt-BR');
    }

    // Formata a data
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    // Mostra erro
    showError(message) {
        const incidentsList = document.getElementById('incidents-list');
        incidentsList.innerHTML = `<div class="loading">${message}</div>`;
    }

    // Inicia o auto-refresh a cada 10 minutos
    startAutoRefresh() {
        // Limpa qualquer intervalo existente
        if (this.refreshInterval) {
            clearInterval(this.refreshInterval);
        }

        // Define o intervalo para 10 minutos (600000 ms)
        this.refreshInterval = setInterval(() => {
            this.refreshData();
        }, 600000); // 10 minutos

        // Inicia contagem regressiva
        this.startCountdown();

        console.log('Auto-refresh iniciado: atualização a cada 10 minutos');
    }

    // Inicia contagem regressiva para próxima atualização
    startCountdown() {
        const updateCountdown = () => {
            const now = new Date();
            const nextUpdate = new Date(now.getTime() + 600000); // 10 minutos
            const timeLeft = nextUpdate - now;
            
            const minutes = Math.floor(timeLeft / 60000);
            const seconds = Math.floor((timeLeft % 60000) / 1000);
            
            const nextUpdateElement = document.getElementById('next-update');
            if (nextUpdateElement) {
                nextUpdateElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
            }
        };

        // Atualiza a cada segundo
        this.countdownInterval = setInterval(updateCountdown, 1000);
        updateCountdown(); // Chama imediatamente
    }

    // Para o auto-refresh
    stopAutoRefresh() {
        if (this.refreshInterval) {
            clearInterval(this.refreshInterval);
            this.refreshInterval = null;
            console.log('Auto-refresh parado');
        }
        
        if (this.countdownInterval) {
            clearInterval(this.countdownInterval);
            this.countdownInterval = null;
        }
    }

    // Atualiza os dados manualmente
    async refreshData() {
        if (this.isRefreshing) return;
        
        this.isRefreshing = true;
        this.showRefreshIndicator();
        
        try {
            await this.loadRSSData();
            this.renderIncidents();
            this.updateStats();
            this.updateOverallStatus();
            this.hideRefreshIndicator();
            
            // Reinicia contagem regressiva após atualização manual
            if (this.countdownInterval) {
                clearInterval(this.countdownInterval);
            }
            this.startCountdown();
            
        } catch (error) {
            console.error('Erro ao atualizar dados:', error);
            this.hideRefreshIndicator();
        } finally {
            this.isRefreshing = false;
        }
    }

    // Detecta mudanças nos incidentes
    detectChanges(newIncidents) {
        if (this.previousIncidents.length === 0) return;

        // Encontra incidentes que mudaram de status
        const resolvedIncidents = [];
        
        newIncidents.forEach(newIncident => {
            const previousIncident = this.previousIncidents.find(prev => prev.guid === newIncident.guid);
            
            if (previousIncident && previousIncident.status !== newIncident.status) {
                // Verifica se mudou para "Service impact" (resolvido)
                if (newIncident.status === 'Service impact' && 
                    (previousIncident.status === 'Service degradation' || 
                     previousIncident.status === 'Service disruption')) {
                    resolvedIncidents.push({
                        title: newIncident.title,
                        previousStatus: previousIncident.status,
                        newStatus: newIncident.status
                    });
                }
            }
        });

        // Toca o som se houver serviços resolvidos
        if (resolvedIncidents.length > 0) {
            this.playNotificationSound();
            this.showNotification(`🎉 ${resolvedIncidents.length} serviço(s) resolvido(s)!`);
        }
    }

    // Cria o elemento de áudio para notificações
    createNotificationSound() {
        // Cria um contexto de áudio para gerar o som
        this.audioContext = null;
        this.notificationSound = null;
        
        try {
            // Cria um som de notificação usando Web Audio API
            this.generateNotificationSound();
        } catch (error) {
            console.warn('Não foi possível criar o som de notificação:', error);
        }
    }

    // Gera um som de notificação
    generateNotificationSound() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            // Cria um som de "ding" usando osciladores
            const createTone = (frequency, duration, startTime) => {
                const oscillator = this.audioContext.createOscillator();
                const gainNode = this.audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(this.audioContext.destination);
                
                oscillator.frequency.setValueAtTime(frequency, startTime);
                oscillator.type = 'sine';
                
                gainNode.gain.setValueAtTime(0.3, startTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
                
                oscillator.start(startTime);
                oscillator.stop(startTime + duration);
            };

            this.notificationSound = () => {
                const now = this.audioContext.currentTime;
                // Cria uma sequência de tons para um som agradável
                createTone(523.25, 0.2, now); // C5
                createTone(659.25, 0.2, now + 0.1); // E5
                createTone(783.99, 0.3, now + 0.2); // G5
            };
        } catch (error) {
            console.warn('Erro ao criar contexto de áudio:', error);
        }
    }

    // Toca o som de notificação
    playNotificationSound() {
        try {
            if (this.notificationSound) {
                // Resume o contexto se estiver suspenso
                if (this.audioContext.state === 'suspended') {
                    this.audioContext.resume();
                }
                this.notificationSound();
            }
        } catch (error) {
            console.warn('Erro ao tocar som de notificação:', error);
        }
    }

    // Mostra indicador de atualização
    showRefreshIndicator() {
        const statusBadge = document.getElementById('overall-status');
        const refreshBtn = document.getElementById('refresh-btn');
        
        statusBadge.textContent = 'Atualizando...';
        statusBadge.className = 'status-badge loading';
        
        // Adiciona spinner ao indicador
        statusBadge.innerHTML = 'Atualizando... <i class="fas fa-spinner fa-spin"></i>';
        
        // Adiciona animação ao botão de refresh
        refreshBtn.classList.add('spinning');
        refreshBtn.disabled = true;
    }

    // Esconde o indicador de atualização
    hideRefreshIndicator() {
        const refreshBtn = document.getElementById('refresh-btn');
        refreshBtn.classList.remove('spinning');
        refreshBtn.disabled = false;
        this.updateOverallStatus();
    }

    // Mostra notificação visual
    showNotification(message) {
        // Remove notificação anterior se existir
        const existingNotification = document.querySelector('.notification-toast');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Cria nova notificação
        const notification = document.createElement('div');
        notification.className = 'notification-toast';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-check-circle"></i>
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        // Adiciona ao body
        document.body.appendChild(notification);

        // Auto-remove após 5 segundos
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);

        // Botão de fechar
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });
    }

    // Testa a notificação (método para teste)
    testNotification() {
        const testBtn = document.getElementById('test-notification-btn');
        
        // Adiciona animação de teste
        testBtn.classList.add('testing');
        
        // Toca o som de notificação
        this.playNotificationSound();
        
        // Mostra notificação de teste
        this.showNotification('🔔 Teste de notificação - Sistema funcionando!');
        
        // Remove animação após 500ms
        setTimeout(() => {
            testBtn.classList.remove('testing');
        }, 500);
        
        console.log('Teste de notificação executado');
    }
}

// Inicializa a aplicação quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    new RSSViewer();
});
