export type ArticleCategory = 'dinamica' | 'radar' | 'tempestades' | 'clima';

export interface ArticleTelemetry {
  label: string;
  value: string;
}

export interface Article {
  id: string;
  title: string;
  category: ArticleCategory;
  categoryLabel: string;
  badgeTone: 'sky' | 'violet' | 'slate';
  date: string;
  datetime: string;
  readTime: string;
  excerpt: string;
  imageUrl: string;
  imageAlt: string;
  author: string;
  coordinates: string;
  paragraphs: string[];
  telemetry: ArticleTelemetry[];
}

export const HERO_ARTICLE: Article = {
  id: 'hero-supercelula-oeste-paulista',
  title: 'Supercélula no Oeste Paulista: Estrutura de Radar e Cisalhamento Vertical',
  category: 'tempestades',
  categoryLabel: 'Destaque Sinótico',
  badgeTone: 'violet',
  date: '03 DEZ 2026',
  datetime: '2026-12-03',
  readTime: '9 min',
  excerpt:
    'Análise da convecção profunda associada ao jato de baixos níveis e à entrada de ar seco em médios níveis, revelando rotação persistente no mesociclone e rajadas severas registradas na estação de Bauru.',
  imageUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrBNcWFWnVfvZHbVWIMlUvDGEsragNh-aA1R_PncPgxnBLNQOsV4j5L1qfm5y8wHkO7briAbAQUlCSrdOTZsaqFG4DWUz8xZJA9A6VUC6nVrTnFMsRRJwHOnytUla_xBQA254gg54ZYldeOmaR2UfD7RyedBKxiXQmkJrolEMrqM73Sxsta9a2166EpXJ-h1qGQwSzKqxoK3ENTndtR0A08gEkdd0aRaNHYuwY9il9mWMxDQku4mQobkvYqKZPZAejc',
  imageAlt:
    'Supercélula atmosférica ao entardecer sobre o interior paulista com nuvens densas em tons azul-ardósia e violeta',
  author: 'Dr. Rafael Albuquerque',
  coordinates: '22.3145° S, 49.0587° W • 1004 hPa',
  paragraphs: [
    'Na tarde de terça-feira, a combinação entre forte aquecimento diurno (CAPE acima de 2.800 J/kg) e cisalhamento efetivo de 0–6 km próximo a 24 m/s sustentou uma supercélula clássica sobre o centro-oeste paulista. O escoamento quente e úmido transportado pelo Jato de Baixos Níveis (JBN) a partir da bacia amazônica estabeleceu uma camada limite altamente instável ao longo do vale do Tietê.',
    'As varreduras volumétricas do radar banda-S instalado em Bauru indicaram eco em gancho bem definido no flanco sudoeste da tormenta e uma Região de Eco Fraco Limitada (BWER) persistente entre 4 km e 7 km de altitude — assinatura inequívoca de corrente ascendente intensa capaz de suspender hidrometeoros antes da precipitação periférica.',
    'Nos cortes de velocidade radial (PPI 0,5° e 1,5°), o dipolo ciclônico manteve diferença de velocidade pico-a-pico superior a 34 m/s durante cinco varreduras consecutivas, acompanhado de queda barométrica local de 4,2 hPa na estação automática de superfície e rajadas registradas de 96 km/h.'
  ],
  telemetry: [
    { label: 'CAPE Superficial', value: '2.840 J/kg' },
    { label: 'Cisalhamento 0–6 km', value: '24,2 m/s' },
    { label: 'Pressão Mínima', value: '1004 hPa' },
    { label: 'Rajada Máxima', value: '96 km/h' },
  ],
};

export const RECENT_ARTICLES: Article[] = [
  {
    id: 'eco-em-arco-costa-sudeste',
    title: 'Assinaturas de Eco em Arco na Costa Sudeste',
    category: 'radar',
    categoryLabel: 'Análise de Radar',
    badgeTone: 'sky',
    date: '01 DEZ 2026',
    datetime: '2026-12-01',
    readTime: '6 min',
    excerpt:
      'Como identificar frentes de rajada e jatos de influxo traseiro usando velocidade radial em banda-S.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAU-CDiEHgw7T_Tydu9ngzlEjFGCCpYHL9z3HOsKHRR-R7BeMxGXas27dN_bVPnnji6wJbjaezjkeGJxTlqeQ9di9N0bFBHDqV9Zl8rQ4W3vDokD5hY4Hk5SMR4AgGmFySNLrpSM1qbTIXFW0KEg58o-4YpTdW1UJhWMLVLpz1jsbEABvh1P1TTYgF_L6HdmbETrciTe03JgjklQaupiJOhb-qU3Z3nqciWwRM079TTbrPGgaUPCoC2d6V2FQ',
    imageAlt: 'Varredura de radar Doppler sobre o litoral brasileiro',
    author: 'Dra. Camila Vasconcelos',
    coordinates: '23.5489° S, 46.6388° W • 1009 hPa',
    paragraphs: [
      'Linhas de instabilidade em transição para configurações em arco (bow echoes) representam um dos mecanismos mais frequentes de ventos destrutivos ao longo da faixa litorânea entre Santos e Cabo Frio durante o semestre quente.',
      'Ao inspecionar o produto de velocidade radial em elevações baixas, o sinal clássico surge na forma de um núcleo de velocidade em direção ao radar na retaguarda do arco convectivo — o jato de influxo traseiro (Rear-Inflow Jet, RIJ). Quando esse núcleo descendente atinge a camada limite marítima, a convergência na borda dianteira acelera o avanço do sistema.',
      'Em episódios recentes monitorados pelos radares da rede sudeste, a detecção de vórtices de extremidade (bookend vortices) no flanco norte do arco antecipou em cerca de 25 minutos a ocorrência de rajadas acima de 80 km/h sobre áreas portuárias.'
    ],
    telemetry: [
      { label: 'Refletividade Máx.', value: '61 dBZ' },
      { label: 'Núcleo RIJ (2 km)', value: '27,5 m/s' },
      { label: 'Deslocamento', value: '58 km/h' },
      { label: 'Banda Operacional', value: 'Banda-S' },
    ],
  },
  {
    id: 'ciclogenese-extratropical-litoral-sul',
    title: 'Ciclogênese Extratropical e Ventos no Litoral Sul',
    category: 'dinamica',
    categoryLabel: 'Dinâmica Atmosférica',
    badgeTone: 'violet',
    date: '29 NOV 2026',
    datetime: '2026-11-29',
    readTime: '8 min',
    excerpt:
      'Acoplamento entre cavado em 500 hPa e advecção quente em superfície na bacia do Prata.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDSh9p1RYQfvDS7loFnFPGG1OyXt2RfS9l-HA5ZbOd9j3YKysq_vmTatWeh4Y5wCo0-neMl8bkMwepCGsBclS0nbsKA1t27TJT6IbLwHxHKOGC2veFMmVMi0v2cktrAUx65FS-CtJt3JRFr4h9Dn22M8nVJNF5qwDFgJh7IngqaVcFzcdUt9KNtIi-J94KCtXeYo2a8zFjni182vpq1zy5fGePhSY003UdusKatoxWiMxsgCjgGhEtBGA',
    imageAlt: 'Banda nebulosa de frente fria avançando sobre a serra',
    author: 'Prof. Henrique Mattos',
    coordinates: '32.0350° S, 52.0986° W • 994 hPa',
    paragraphs: [
      'A rápida intensificação de centros de baixa pressão na costa do Rio Grande do Sul e do Uruguai responde diretamente ao acoplamento baroclínico entre um cavado amplificado em 500 hPa e uma zona frontal estacionária sobre o estuário do Prata.',
      'Com a aproximação do eixo do cavado para leste dos Andes, a advecção de vorticidade ciclônica em níveis médios induz movimentos ascendentes vigorosos sobre o setor quente, onde a advecção térmica positiva em 850 hPa reduz rapidamente a espessura geopotencial à retaguarda.',
      'O resultado observado nas cartas sinóticas de superfície foi um aprofundamento de 14 hPa em 24 horas, gerando gradiente bárico acentuado e ventos sustentados do quadrante sudoeste entre 60 km/h e 75 km/h na faixa costeira.'
    ],
    telemetry: [
      { label: 'Centro em Superfície', value: '994 hPa' },
      { label: 'Taxa 24h', value: '-14 hPa' },
      { label: 'Cavado 500 hPa', value: '5540 mgp' },
      { label: 'Agitação Marítima', value: '4,2 m' },
    ],
  },
  {
    id: 'salto-de-relampagos-nucleos-severos',
    title: 'Salto de Relâmpagos em Núcleos Convectivos Severos',
    category: 'tempestades',
    categoryLabel: 'Tempestades',
    badgeTone: 'sky',
    date: '26 NOV 2026',
    datetime: '2026-11-26',
    readTime: '5 min',
    excerpt:
      'Correlação entre taxas de descargas GLM e intensificação rápida da corrente ascendente.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDPzil0hXcZUQ99vLVA51dcw14wSfcrz68SHLYi252stfdMl0tDEUSiVA3dCsvaq7Ol3xaSz1DBNmsJSZKmDyJFLzOZd04oOfSlJ8farLmrsiwZSI6FhIgXXGDjS-icWAaNKGi4hbo1GJl0e6g0SnP8yTQrIcs8owrPiD341jfUsPCGkymKMsjvp0mO0F5yTC-PCN2mU3v8lCfA5oiJxXkYaHGyOi4hU5Rzwl8sSNWNok49yXSLHLTjI10A8jk',
    imageAlt: 'Descargas elétricas intranuvem em cumulonimbus noturno',
    author: 'Dra. Beatriz Nogueira',
    coordinates: '25.4284° S, 49.2733° W • 1007 hPa',
    paragraphs: [
      'O monitoramento contínuo por meio do sensor geoestacionário GLM (Geostationary Lightning Mapper) transformou a janela de antecipação para tempestades produtoras de granizo e microexplosões no Centro-Sul do Brasil.',
      'Quando uma célula convectiva experimenta aceleração súbita da corrente ascendente atravessando a isoterma de -20 °C, o volume de graupel e cristais de gelo em colisão na região mista multiplica-se exponencialmente. Esse processo produz o chamado lightning jump: um aumento abrupto acima de dois desvios-padrão na taxa total de flashes por minuto.',
      'Em análises comparativas com radares polarimétricos, o pico elétrico precede a chegada do núcleo de granizo ao solo em intervalos entre 10 e 18 minutos, oferecendo um marcador objetivo de severidade mesmo em áreas com bloqueio orográfico de radar.'
    ],
    telemetry: [
      { label: 'Taxa GLM Pico', value: '68 flashes/min' },
      { label: 'Lead Time Médio', value: '14 min' },
      { label: 'Topo Convectivo', value: '15,8 km' },
      { label: 'Isoterma -20 °C', value: '7.420 m' },
    ],
  },
  {
    id: 'bifurcacao-jato-subtropical-250hpa',
    title: 'Bifurcação do Jato Subtropical em 250 hPa',
    category: 'dinamica',
    categoryLabel: 'Dinâmica Atmosférica',
    badgeTone: 'violet',
    date: '23 NOV 2026',
    datetime: '2026-11-23',
    readTime: '7 min',
    excerpt:
      'Por que regiões de saída polar favorecem divergência em altos níveis e chuvas persistentes.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAtV3ukGi2jgOzCtGN5lT9eJzTxupZXUW6hRkcTKlhOTP1wZ6ren6ENvqUfHLjdZpnCiak27z9zuPSj7OhIxfmQrBH1DJtn_JY8VSk6wTZ6BcXi4dCqn8NCTGD5zUoYSpZl7rtMsO9MIpy6dWCU6gTjkIOt3ve9TdxQCcaAudhfz4vJReWR4MYT0y8SpyBpiKm40g8SvuALsoTyfGNY06odfcMW1hzdOidklfu-aHFcW0oHlPObVKyRgw',
    imageAlt: 'Nuvens cirrus de alta altitude desenhando o jato subtropical',
    author: 'Dr. Rafael Albuquerque',
    coordinates: '21.1704° S, 47.8103° W • 250 hPa',
    paragraphs: [
      'A configuração do escoamento em 250 hPa frequentemente governa onde os sistemas convectivos organizados encontrarão suporte dinâmico para persistir além do ciclo diurno de aquecimento.',
      'Quando o Jato Subtropical se bifurca sobre o continente sul-americano, cria-se uma região de difluência acentuada combinada ao quadrante esquerdo da saída do ramo norte. Pela teoria quase-geostrófica e pela circulação secundária ageostrófica associada ao máximo de vento, essa porção promove forte divergência em altitude.',
      'A remoção contínua de massa em altos níveis reduz a pressão na coluna e sustenta convergência úmida prolongada em baixos níveis, explicando acumulados expressivos de precipitação estratiforme e convectiva em Minas Gerais e São Paulo.'
    ],
    telemetry: [
      { label: 'Núcleo do Jato', value: '54 m/s' },
      { label: 'Divergência 250 hPa', value: '+3,8 ×10⁻⁵ s⁻¹' },
      { label: 'Nível de Análise', value: '10.650 m' },
      { label: 'Ômega 500 hPa', value: '-0,9 Pa/s' },
    ],
  },
  {
    id: 'transporte-umidade-zcas-primavera',
    title: 'Transporte de Umidade na ZCAS de Primavera',
    category: 'clima',
    categoryLabel: 'Padrões Climáticos',
    badgeTone: 'slate',
    date: '19 NOV 2026',
    datetime: '2026-11-19',
    readTime: '9 min',
    excerpt:
      'Monitoramento do fluxo integrado de vapor entre a Amazônia Central e o Sudeste brasileiro.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDVU4MmEdXajmRCuNVkvvTD1V8jF_XqM9LQv_us7v0u33YMBD7jgatBaAJg5NLBLWCizD4AoOXCNWuq_Sd0_oK9WmGSZfNXGYr3PfIZXPaxZFP438xmopASKaxIbOPxApU6iUWmCk6yhQkXhdWwrvcK3HDhgJ2rNkItpcXB_HKwHGjycZ5Kwv1165rf4ALgnI-hpdE3MDkLrinCNcBPltXlIL1QWOFzwDFVtcjdu93SNdq67fCuFoZcVL_SP3E',
    imageAlt: 'Nebulosidade convectiva e umidade sobre a bacia amazônica',
    author: 'Dra. Marina Teixeira',
    coordinates: '15.7975° S, 47.8919° W • 1011 hPa',
    paragraphs: [
      'A organização do primeiro corredor persistente de umidade da estação marca a transição consolidada do regime seco para o período chuvoso no Brasil Central e Sudeste. A Zona de Convergência do Atlântico Sul (ZCAS) configura uma banda de nebulosidade orientada de noroeste para sudeste por pelo menos quatro dias consecutivos.',
      'A métrica mais objetiva para acompanhar esse canal atmosférico é o Transporte Integrado de Vapor (IVT — Integrated Vapor Transport) entre 1000 hPa e 300 hPa. Valores superiores a 500 kg/(m·s) alinhados entre Rondônia, Mato Grosso e o litoral fluminense revelam a eficiência dos chamados rios voadores.',
      'Enquanto a Alta da Bolívia ancora a divergência em 200 hPa a oeste, a borda oeste do Anticiclone Subtropical do Atlântico Sul (ASAS) ajuda a canalizar a convergência de umidade sobre o Sudeste, elevando o risco hidrológico em bacias urbanas.'
    ],
    telemetry: [
      { label: 'IVT Máximo', value: '620 kg/m·s' },
      { label: 'Água Precipitável', value: '52 mm' },
      { label: 'Persistência', value: '108 horas' },
      { label: 'Alta da Bolívia', value: '12480 mgp' },
    ],
  },
  {
    id: 'calibracao-polarimetria-dupla-chuva',
    title: 'Calibração de Polarimetria Dupla em Chuva Intensa',
    category: 'radar',
    categoryLabel: 'Análise de Radar',
    badgeTone: 'sky',
    date: '15 NOV 2026',
    datetime: '2026-11-15',
    readTime: '6 min',
    excerpt:
      'Uso de Kdp e Zdr para estimativa quantitativa de precipitação sem atenuação de sinal.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDypOx1oYeJ-Lj-VVMIwCp3BhgYW0D2MA31xLx7tVkyHL81OkA-ru2n9AYL0B5G0tJjG7ATn7hP0xxtQ94kRnLSIXoaxHqQ5pjvJ0JCSRTJ0WBMqRZW2zvNcaT2jJxRO3FvAR_cOovI9kbJvPRFrVbh00gHZuJ59cTYN0TsVlHa0fost_95-nkaIg7Y9BPg5qXfytnzJC-dqgLHGwmtHcHJZvrLoWaSRrXnZ1vK9HgsfQcw_pNzEUxcVHO7imc1Nv7r',
    imageAlt: 'Estação meteorológica automática sob céu de tempestade',
    author: 'Eng. Lucas Cavalcanti',
    coordinates: '22.9068° S, 43.1729° W • 1012 hPa',
    paragraphs: [
      'Relações tradicionais entre refletividade e taxa de precipitação (relação Z-R) sofrem desvios significativos em sistemas tropicais com alta concentração de gotas grandes ou presença de granizo em derretimento, além de erros decorrentes da calibração de potência do transmissor.',
      'A introdução da polarimetria dupla permite explorar o deslocamento de fase diferencial específico (Kdp) e a refletividade diferencial (Zdr). Como Kdp depende apenas da diferença de fase entre as polarizações horizontal e vertical ao atravessar gotas achatadas pela resistência do ar, a variável é imune à atenuação e à calibração absoluta do radar.',
      'Em testes com redes pluviométricas de alta densidade na Região Metropolitana do Rio de Janeiro, estimadores combinados R(Kdp, Zdr) reduziram o erro médio quadrático em eventos acima de 50 mm/h em mais de 32%.'
    ],
    telemetry: [
      { label: 'Kdp de Pico', value: '4,6 °/km' },
      { label: 'Zdr Médio', value: '+2,4 dB' },
      { label: 'Correlação ρhv', value: '0,982' },
      { label: 'Redução de Viés', value: '-32,4%' },
    ],
  },
  {
    id: 'teleconexoes-enso-anomalias-verao',
    title: 'Teleconexões ENSO e Anomalias de Verão no Sul',
    category: 'clima',
    categoryLabel: 'Padrões Climáticos',
    badgeTone: 'slate',
    date: '11 NOV 2026',
    datetime: '2026-11-11',
    readTime: '10 min',
    excerpt:
      'Impacto das águas superficiais do Pacífico Equatorial na frequência de bloqueios atmosféricos.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCm-zY088Gt4aZaBXzMOBn7wP2z4HVVcEDSQMd3_Nt4nJi84fg9PYosEJXcnA8Luyd7d0292-F6Hv4i7DnOnhd87H1TBZ6-tQZHB5nhlcmsE2Cs7AyMhCtSpAgZHy76mDpCyQ7qEoyvrpuiqD3BQvvsvRHR4djgORFhDnhlS58qlcZ7lnW4HZTiT9mkbKtjW2FXdEmkAvSLX7vAKKhAulu4aTkaWruImfzkLC9qsxE-HZcDHL5wL-Jkrrm6AA',
    imageAlt: 'Superfície oceânica sob céu nublado crepuscular',
    author: 'Dra. Marina Teixeira',
    coordinates: '27.5954° S, 48.5480° W • 1015 hPa',
    paragraphs: [
      'Oscilações térmicas no Pacífico Equatorial Central e Leste alteram a célula de Walker e disparam trens de ondas de Rossby que cruzam o Pacífico Sul até atingir o cone sul da América do Sul — padrão conhecido como Pacífico–América do Sul (PSA).',
      'Mesmo em fases de transição ou neutralidade com viés térmico específico no Niño 3.4, a interação com o Modo Anular Sul (SAM) e com anomalias de temperatura da superfície do mar no Atlântico Sudoeste modula a posição preferencial da corrente de jato polar.',
      'Essa modulação determina se frentes frias cruzarão rapidamente o Sul com chuvas regulares ou se ficarão bloqueadas sobre o oceano adjacente, favorecendo ondas de calor secas ou episódios estacionários de precipitação extrema.'
    ],
    telemetry: [
      { label: 'Índice Niño 3.4', value: '+0,65 °C' },
      { label: 'Índice SAM', value: '-1,12 σ' },
      { label: 'Anomalia TSM Atl.', value: '+0,90 °C' },
      { label: 'Horizonte Sazonal', value: 'DJF 26/27' },
    ],
  },
  {
    id: 'anatomia-nuvens-prateleira-instabilidade',
    title: 'Anatomia de Nuvens Prateleira em Linhas de Instabilidade',
    category: 'tempestades',
    categoryLabel: 'Tempestades',
    badgeTone: 'sky',
    date: '08 NOV 2026',
    datetime: '2026-11-08',
    readTime: '5 min',
    excerpt:
      'Dinâmica da piscina fria e transição brusca de pressão na passagem de sistemas convectivos.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBmwb9QFzzr9nTAWbrPHjOhHn3wgGNljCvhY0mhCxtcugNknVAblgXgWkWQ2xg1eHOnDpxl2QeubE_n_J15TRRrh-WuAA5pA9JuX5vPsIYIQ6LodgGrpHh0SxcERYz-FUYTy33bzsPCNcIvzDu1D_x-9vse7pT3LJo_yrjN_2ysiR2gOta7CWXkXBafsKASGhOdhe4fxnvF_oI_BMFIYjuFrN-3n6K0_GoUsaNS0vdxZomg_JV5fJnh4w',
    imageAlt: 'Nuvem prateleira arcus avançando sobre o horizonte',
    author: 'Prof. Henrique Mattos',
    coordinates: '23.3103° S, 51.1628° W • 1006 hPa',
    paragraphs: [
      'Poucas feições visuais anunciam com tanta clareza a chegada iminente de uma frente de rajada quanto uma nuvem prateleira (arcus shelf cloud) bem organizada. Formada na borda dianteira da piscina fria gerada pelas correntes descendentes da tempestade, sua estrutura laminar revela o levantamento forçado do ar quente pré-existente.',
      'À medida que o ar denso e resfriado pela evaporação das chuvas se espalha junto ao solo como uma corrente de densidade, ele atua como uma cunha mecânica. O ar quente e úmido à frente é erguido rapidamente acima do Nível de Condensação por Levantamento, condensando na base estriada da prateleira.',
      'Registros barográficos de alta frequência mostram um salto de pressão típico de 2 a 5 hPa segundos antes da guinada dos ventos e da queda térmica abrupta de até 9 °C em dez minutos.'
    ],
    telemetry: [
      { label: 'Salto Bárico', value: '+3,9 hPa' },
      { label: 'Queda Térmica', value: '-8,7 °C' },
      { label: 'Base da Arcus', value: '620 m' },
      { label: 'Frente de Rajada', value: '82 km/h' },
    ],
  },
  {
    id: 'leitura-hodografas-perfil-skew-t',
    title: 'Leitura de Hodógrafas e Perfil Vertical Skew-T',
    category: 'dinamica',
    categoryLabel: 'Dinâmica Atmosférica',
    badgeTone: 'violet',
    date: '04 NOV 2026',
    datetime: '2026-11-04',
    readTime: '7 min',
    excerpt:
      'Guia prático para avaliar helicidade relativa à tempestade e nível de condensação por levantamento.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDRCHtOi5IRVcSqXHBobce94j-tLQSA6jXYSIa3P9nLYXdhQuXshT06oCioQZrNt2B3_hJN5shLtXYnVbp7dCSIg5w4qgRfNc-k95S2CD7SZ4oyIf7JWXeVNJv5hYdsu_sNeFDTgVWfCSooo6EpCq7xvdU0TG7HLNN_32RXXZ4_ROb2-eVDo5mK9IQc1tXrWl4Tyl75K25yOR-IejkX2gpbGsJsebfVfVXGekoa5J2YsSAmyoIFS6faW12dCMDVuQE',
    imageAlt: 'Radiossonda meteorológica subindo em céu crepuscular',
    author: 'Dr. Rafael Albuquerque',
    coordinates: '23.6226° S, 46.6566° W • 12 UTC',
    paragraphs: [
      'A interpretação conjunta do diagrama termodinâmico Skew-T log-P e da hodógrafa de vento vertical constitui a base operacional para distinguir entre convecção unicelular efêmera, sistemas multicelulares e supercélulas organizadas.',
      'Enquanto o Skew-T quantifica a energia potencial convectiva disponível (CAPE), a inibição convectiva (CIN) e a altura do Nível de Condensação por Levantamento (NCL), a hodógrafa revela a curvatura do vetor vento nos primeiros quilômetros da troposfera.',
      'Curvaturas horárias pronunciadas nos primeiros 3 km — características no hemisfério sul de ambientes com giro anti-horário do vento de nordeste em superfície para noroeste em 700 hPa — elevam a Helicidade Relativa à Tempestade (SRH 0–1 km e 0–3 km), favorecendo a organização de mesociclones persistentes.'
    ],
    telemetry: [
      { label: 'SRH 0–3 km', value: '-265 m²/s²' },
      { label: 'NCL (LCL)', value: '940 m' },
      { label: 'CIN Residual', value: '-18 J/kg' },
      { label: 'Lapse Rate 700-500', value: '7,1 °C/km' },
    ],
  },
];

export const ALL_ARTICLES: Article[] = [HERO_ARTICLE, ...RECENT_ARTICLES];
