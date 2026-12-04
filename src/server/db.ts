import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import type {
  BeforeAfterCase,
  EvaluationRequest,
  GalleryItem,
  InstitutionalSettings,
  Professional,
  Treatment,
} from '../types.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const DB_PATH = path.join(DATA_DIR, 'novaface.db');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

export const db = new DatabaseSync(DB_PATH);

export function getUploadsDir(): string {
  return UPLOADS_DIR;
}

export function initDatabase(): void {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS admin_credentials (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      password_hash TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS institutional_settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      clinic_name TEXT NOT NULL,
      unit_label TEXT NOT NULL,
      address TEXT NOT NULL,
      whatsapp TEXT NOT NULL,
      whatsapp_digits TEXT NOT NULL,
      instagram TEXT NOT NULL,
      instagram_url TEXT NOT NULL,
      website_url TEXT NOT NULL,
      maps_url TEXT NOT NULL,
      attendance_info TEXT NOT NULL,
      hero_title TEXT NOT NULL,
      hero_subtitle TEXT NOT NULL,
      about_philosophy TEXT NOT NULL,
      cta_title TEXT NOT NULL,
      cta_subtitle TEXT NOT NULL,
      privacy_policy_note TEXT NOT NULL,
      data_retention_days INTEGER NOT NULL DEFAULT 90,
      logo_url TEXT NOT NULL,
      hero_image_url TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS professionals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      role_title TEXT NOT NULL,
      registry TEXT NOT NULL DEFAULT '',
      specialty_area TEXT NOT NULL,
      bio TEXT NOT NULL DEFAULT '',
      photo_url TEXT,
      is_active INTEGER NOT NULL DEFAULT 1,
      display_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS treatments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      short_description TEXT NOT NULL,
      approved_info TEXT NOT NULL,
      evaluation_guidance TEXT NOT NULL,
      image_url TEXT,
      image_kind TEXT NOT NULL DEFAULT 'none',
      professional_id INTEGER REFERENCES professionals(id) ON DELETE SET NULL,
      is_active INTEGER NOT NULL DEFAULT 1,
      is_featured INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'available',
      display_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS gallery_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      caption TEXT NOT NULL,
      image_url TEXT NOT NULL,
      media_classification TEXT NOT NULL DEFAULT 'referencia_ambiente',
      is_active INTEGER NOT NULL DEFAULT 1,
      display_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS evaluation_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      client_name TEXT NOT NULL,
      procedure_name TEXT NOT NULL,
      treatment_id INTEGER REFERENCES treatments(id) ON DELETE SET NULL,
      preferred_period TEXT NOT NULL,
      message TEXT NOT NULL DEFAULT '',
      lgpd_consent INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'novo',
      admin_notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS before_after_cases (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,
      title TEXT NOT NULL,
      caption TEXT NOT NULL DEFAULT '',
      before_image_url TEXT NOT NULL,
      after_image_url TEXT NOT NULL,
      is_authorized INTEGER NOT NULL DEFAULT 0,
      authorization_note TEXT NOT NULL DEFAULT '',
      is_active INTEGER NOT NULL DEFAULT 1,
      display_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  seedInitialData();
  migrateVisualAssets2_0();
  migrateVisualAssetsCatalogComplete();
}

function seedInitialData(): void {
  const settingsRow = db
    .prepare('SELECT id FROM institutional_settings WHERE id = 1')
    .get();

  if (!settingsRow) {
    db.prepare(`
      INSERT INTO institutional_settings (
        id, clinic_name, unit_label, address, whatsapp, whatsapp_digits,
        instagram, instagram_url, website_url, maps_url, attendance_info,
        hero_title, hero_subtitle, about_philosophy, cta_title, cta_subtitle,
        privacy_policy_note, data_retention_days, logo_url, hero_image_url
      ) VALUES (
        1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
      )
    `).run(
      'NovaFace',
      'São Caetano do Sul',
      'Rua Oriente, 436, sala 5, bairro Barcelona, São Caetano do Sul — SP',
      '(11) 97373-6473',
      '5511973736473',
      '@novaface3',
      'https://www.instagram.com/novaface3/',
      'https://novaface.com.br/',
      'https://www.google.com/maps/search/?api=1&query=Rua+Oriente+436+sala+5+Barcelona+Sao+Caetano+do+Sul+SP',
      'Atendimento personalizado mediante agendamento prévio pelo WhatsApp oficial da unidade.',
      'Sua melhor versão começa com cuidado.',
      'Estética, saúde e bem-estar em uma experiência que valoriza sua beleza natural e sua individualidade.',
      'Na NovaFace, acreditamos em uma estética que respeita os traços únicos de cada pessoa. Em nossa unidade em São Caetano do Sul, unimos atendimento profissional, acolhimento e cuidado individualizado para promover harmonia, saúde e autoestima — com naturalidade e transparência.',
      'Harmonia que se vê no espelho, não só na foto.',
      'Converse com nossa equipe em São Caetano do Sul para receber informações aprovadas sobre os procedimentos e solicitar sua avaliação presencial.',
      'Os dados informados neste contato (nome, procedimento de interesse e melhor período para retorno) são utilizados exclusivamente para atendimento da sua solicitação via WhatsApp, em conformidade com a Lei Geral de Proteção de Dados (LGPD). Não solicitamos dados clínicos ou documentos neste formulário comercial.',
      90,
      '/assets/aistudio/1c29a27056607b71d8b678056e3731a7ea2488893b063d0b5cf9b74f5cbab16d__1__ca3c6630.png',
      '/src/assets/images/real_recepcao_ampla.jpg'
    );
  }

  const profCount = db
    .prepare('SELECT COUNT(*) as total FROM professionals')
    .get() as { total: number };

  if (profCount.total === 0) {
    const insertProf = db.prepare(`
      INSERT INTO professionals (slug, name, role_title, registry, specialty_area, bio, photo_url, is_active, display_order)
      VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)
    `);

    insertProf.run(
      'dra-ana-nunes',
      'Dra. Ana Nunes',
      'Enfermeira esteticista',
      '',
      'Estética e Bem-Estar',
      'Atuação dedicada ao cuidado estético com foco em acolhimento, segurança e valorização da beleza natural.',
      null,
      1
    );

    insertProf.run(
      'dr-fernando-faria-bernils',
      'Dr. Fernando Faria Bernils',
      'Dentista',
      'CRO-SP 41554',
      'Odontologia Estética',
      'Atuação em odontologia com foco em saúde bucal, harmonia do sorriso e atendimento individualizado.',
      null,
      2
    );

    insertProf.run(
      'dra-laura-cristina-araujo-melo-fernandes',
      'Dra. Laura Cristina Araújo Melo Fernandes',
      'Dentista',
      'CRO-SP 138750',
      'Odontologia Estética',
      'Atuação em odontologia estética e restauradora, conduzindo avaliações alinhadas às características de cada paciente.',
      null,
      3
    );
  }

  const treatmentCount = db
    .prepare('SELECT COUNT(*) as total FROM treatments')
    .get() as { total: number };

  if (treatmentCount.total === 0) {
    const insertTreatment = db.prepare(`
      INSERT INTO treatments (
        slug, name, category, short_description, approved_info, evaluation_guidance,
        image_url, image_kind, professional_id, is_active, is_featured, status, display_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL, 1, ?, ?, ?)
    `);

    const harmonizacaoImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['harmonizacao-facial'];
    const preenchimentoImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['preenchimento'];
    const labialImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['preenchimento-labial'];
    const toxinaImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['toxina-botulinica'];
    const botoxOlhosImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['botox-regioes-olhos-testa'];
    const fiosPdoImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['fios-de-pdo'];
    const bioestImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['bioestimuladores'];
    const morpheusImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['morpheus-8'];
    const laserCo2Img = EXCLUSIVE_TREATMENT_IMAGE_MAP['laser-co2-fracionado'];
    const peelingImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['peeling-de-hollywood'];
    const endoliftFacialImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['endolift-facial'];
    const corporalImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['estetica-corporal'];
    const gluteaImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['harmonizacao-glutea'];
    const intimaImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['harmonizacao-intima'];
    const criolipoliseImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['criolipolise'];
    const ozonioImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['ozonioterapia'];
    const depilacaoImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['depilacao-a-laser'];
    const tecCo2Img = EXCLUSIVE_TREATMENT_IMAGE_MAP['tecnologia-co2-fracionado'];
    const tecEndoliftImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['tecnologia-endolift'];
    const tecFotonaImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['tecnologia-fotona'];
    const tecLavieenImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['tecnologia-lavieen'];
    const tecIproImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['tecnologia-ipro'];
    const tecHidroImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['tecnologia-hidro'];
    const remocaoImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['remocao-de-tatuagem'];
    const extracaoSisoImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['extracao-de-siso'];
    const alinhadoresImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['alinhadores-invisiveis'];
    const clareamentoImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['clareamento-dental'];
    const facetasImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['facetas-em-resina'];
    const restauracaoImg = EXCLUSIVE_TREATMENT_IMAGE_MAP['restauracao-resina-composta'];

    const seedTreatments: Array<{
      slug: string;
      name: string;
      category: string;
      short_description: string;
      approved_info: string;
      evaluation_guidance: string;
      image_url: string | null;
      image_kind: string;
      is_featured: number;
      status: string;
    }> = [
      // ESTÉTICA FACIAL
      {
        slug: 'harmonizacao-facial',
        name: 'Harmonização facial',
        category: 'Estética Facial',
        short_description: 'Abordagem personalizada que busca equilíbrio entre os traços faciais, respeitando sua identidade e naturalidade.',
        approved_info: 'Planejamento conduzido de forma individual em avaliação presencial na unidade de São Caetano do Sul, considerando as características anatômicas e os objetivos pessoais de cada paciente.',
        evaluation_guidance: 'Solicite uma avaliação presencial para conversar com nossa equipe sobre as possibilidades adequadas ao seu rosto.',
        image_url: harmonizacaoImg,
        image_kind: 'editorial',
        is_featured: 1,
        status: 'available',
      },
      {
        slug: 'preenchimento',
        name: 'Preenchimento',
        category: 'Estética Facial',
        short_description: 'Procedimento voltado à reposição suave de volume e contorno facial com foco em proporções naturais.',
        approved_info: 'A definição das áreas abordadas e da conduta mais adequada é feita exclusivamente após análise individual em consulta de avaliação.',
        evaluation_guidance: 'Entre em contato pelo WhatsApp oficial para esclarecer dúvidas iniciais e agendar sua avaliação.',
        image_url: preenchimentoImg,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'available',
      },
      {
        slug: 'preenchimento-labial',
        name: 'Preenchimento labial',
        category: 'Estética Facial',
        short_description: 'Cuidado estético dedicado à definição, hidratação e harmonia do contorno dos lábios.',
        approved_info: 'Cada atendimento considera a proporção facial e o desejo de naturalidade de quem busca o procedimento, sem padrões rígidos.',
        evaluation_guidance: 'Solicite sua avaliação para receber orientações específicas diretamente da nossa equipe.',
        image_url: labialImg,
        image_kind: 'editorial',
        is_featured: 1,
        status: 'available',
      },
      {
        slug: 'toxina-botulinica',
        name: 'Toxina botulínica',
        category: 'Estética Facial',
        short_description: 'Aplicação voltada à suavização de marcas de expressão, preservando a leveza e a naturalidade do olhar e da face.',
        approved_info: 'A indicação dos pontos e da abordagem é definida em avaliação presencial, respeitando a expressividade individual.',
        evaluation_guidance: 'Fale com a equipe NovaFace para consultar disponibilidade e agendar sua avaliação.',
        image_url: toxinaImg,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'available',
      },
      {
        slug: 'botox-regioes-olhos-testa',
        name: 'Botox para regiões dos olhos e testa',
        category: 'Estética Facial',
        short_description: 'Cuidado direcionado ao terço superior da face, promovendo aparência descansada e equilibrada.',
        approved_info: 'Procedimento planejado de acordo com a dinâmica muscular observada durante o atendimento presencial na unidade.',
        evaluation_guidance: 'Solicite atendimento pelo WhatsApp para agendar uma conversa de avaliação na unidade.',
        image_url: botoxOlhosImg,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'available',
      },
      {
        slug: 'fios-de-pdo',
        name: 'Fios de PDO',
        category: 'Estética Facial',
        short_description: 'Técnica estética voltada à sustentação e cuidado da qualidade tecidual facial com discrição.',
        approved_info: 'A pertinência e o planejamento do procedimento dependem de avaliação clínica individual realizada por profissional habilitado.',
        evaluation_guidance: 'Consulte a disponibilidade deste procedimento ao solicitar sua avaliação.',
        image_url: fiosPdoImg,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'on_request',
      },
      {
        slug: 'bioestimuladores',
        name: 'Bioestimuladores',
        category: 'Estética Facial',
        short_description: 'Cuidado voltado ao estímulo gradual e à vitalidade da pele, acompanhando o ritmo natural do organismo.',
        approved_info: 'A escolha da abordagem mais compatível com as necessidades da sua pele ocorre durante a avaliação presencial.',
        evaluation_guidance: 'Agende sua avaliação para conversar sobre cuidados personalizados para a qualidade da pele.',
        image_url: bioestImg,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'available',
      },
      {
        slug: 'morpheus-8',
        name: 'Morpheus 8',
        category: 'Estética Facial',
        short_description: 'Tecnologia estética aplicada em protocolos personalizados para cuidado facial e corporal.',
        approved_info: 'A utilização desta tecnologia é confirmada conforme agenda e avaliação individual junto à equipe da unidade.',
        evaluation_guidance: 'Verifique a disponibilidade atual pelo WhatsApp oficial da NovaFace São Caetano do Sul.',
        image_url: morpheusImg,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'on_request',
      },
      {
        slug: 'laser-co2-fracionado',
        name: 'Laser CO2 fracionado',
        category: 'Estética Facial',
        short_description: 'Tecnologia a laser voltada à renovação e uniformidade da superfície da pele.',
        approved_info: 'Protocolo conduzido apenas após avaliação presencial criteriosa do tipo de pele e das necessidades individuais.',
        evaluation_guidance: 'Consulte a agenda e disponibilidade deste atendimento com nossa equipe.',
        image_url: laserCo2Img,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'on_request',
      },
      {
        slug: 'peeling-de-hollywood',
        name: 'Peeling de Hollywood',
        category: 'Estética Facial',
        short_description: 'Protocolo de cuidado facial voltado ao viço, luminosidade e textura suave da pele.',
        approved_info: 'Procedimento avaliado de maneira personalizada para alinhar expectativas e cuidados adequados à sua rotina.',
        evaluation_guidance: 'Entre em contato para consultar disponibilidade e solicitar uma avaliação.',
        image_url: peelingImg,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'on_request',
      },
      {
        slug: 'endolift-facial',
        name: 'Endolift facial',
        category: 'Estética Facial',
        short_description: 'Tecnologia a laser aplicada com foco em contorno e firmeza facial sob avaliação individual.',
        approved_info: 'A indicação e a disponibilidade da tecnologia são confirmadas pela equipe técnica após avaliação presencial.',
        evaluation_guidance: 'Solicite informações sobre disponibilidade junto à equipe da unidade.',
        image_url: endoliftFacialImg,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'on_request',
      },

      // ESTÉTICA CORPORAL
      {
        slug: 'estetica-corporal',
        name: 'Estética corporal',
        category: 'Estética Corporal',
        short_description: 'Cuidados voltados ao bem-estar corporal, contorno e autoestima com planejamento individualizado.',
        approved_info: 'Os protocolos corporais são desenhados conforme os objetivos de cada pessoa após conversa e avaliação presencial.',
        evaluation_guidance: 'Solicite sua avaliação para conhecer os cuidados corporais disponíveis na unidade.',
        image_url: corporalImg,
        image_kind: 'editorial',
        is_featured: 1,
        status: 'available',
      },
      {
        slug: 'harmonizacao-glutea',
        name: 'Harmonização glútea',
        category: 'Estética Corporal',
        short_description: 'Abordagem estética dedicada ao equilíbrio, contorno e naturalidade da região glútea.',
        approved_info: 'Cada caso é avaliado individualmente por profissional habilitado, priorizando segurança e naturalidade.',
        evaluation_guidance: 'Converse com nossa equipe para agendar uma avaliação presencial e esclarecer dúvidas.',
        image_url: gluteaImg,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'on_request',
      },
      {
        slug: 'harmonizacao-intima',
        name: 'Harmonização íntima feminina e masculina',
        category: 'Estética Corporal',
        short_description: 'Atendimento reservado e acolhedor voltado ao conforto, autoestima e cuidado estético íntimo.',
        approved_info: 'Realizado com total privacidade e respeito, mediante avaliação presencial prévia com profissional responsável.',
        evaluation_guidance: 'Solicite uma avaliação discreta pelo nosso canal oficial de WhatsApp.',
        image_url: intimaImg,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'on_request',
      },
      {
        slug: 'criolipolise',
        name: 'Criolipólise',
        category: 'Estética Corporal',
        short_description: 'Tecnologia estética corporal aplicada de forma planejada após avaliação das regiões de interesse.',
        approved_info: 'A realização e o agendamento seguem o calendário de disponibilidade da unidade em São Caetano do Sul.',
        evaluation_guidance: 'Consulte as datas de disponibilidade e solicite sua avaliação pelo WhatsApp.',
        image_url: criolipoliseImg,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'on_request',
      },
      {
        slug: 'ozonioterapia',
        name: 'Ozonioterapia',
        category: 'Estética Corporal',
        short_description: 'Prática integrativa voltada ao suporte de saúde e bem-estar sob acompanhamento profissional.',
        approved_info: 'A condução é definida exclusivamente em avaliação individualizada de acordo com os objetivos de bem-estar.',
        evaluation_guidance: 'Fale com a equipe para confirmar disponibilidade e agendar sua avaliação.',
        image_url: ozonioImg,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'on_request',
      },
      {
        slug: 'depilacao-a-laser',
        name: 'Depilação a laser',
        category: 'Estética Corporal',
        short_description: 'Cuidado corporal com tecnologia a laser para maior praticidade e conforto no dia a dia.',
        approved_info: 'Disponibilidade e orientações sobre áreas de aplicação são informadas pela equipe conforme a agenda da unidade.',
        evaluation_guidance: 'Entre em contato pelo WhatsApp oficial para consultar disponibilidade.',
        image_url: depilacaoImg,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'on_request',
      },

      // LASER E TECNOLOGIAS
      {
        slug: 'tecnologia-co2-fracionado',
        name: 'CO2 fracionado',
        category: 'Laser e Tecnologias',
        short_description: 'Plataforma a laser utilizada em protocolos de renovação cutânea definidos após avaliação.',
        approved_info: 'Tecnologia operada segundo critérios de segurança e disponibilidade de agenda da unidade.',
        evaluation_guidance: 'Consulte a disponibilidade atual desta tecnologia pelo WhatsApp oficial.',
        image_url: tecCo2Img,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'on_request',
      },
      {
        slug: 'tecnologia-endolift',
        name: 'Endolift',
        category: 'Laser e Tecnologias',
        short_description: 'Recurso tecnológico a laser para protocolos estéticos minimamente invasivos sob avaliação.',
        approved_info: 'Atendimento sujeito à avaliação presencial e confirmação de agenda técnica na unidade.',
        evaluation_guidance: 'Solicite informações sobre disponibilidade junto à equipe NovaFace.',
        image_url: tecEndoliftImg,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'on_request',
      },
      {
        slug: 'tecnologia-fotona',
        name: 'Fotona',
        category: 'Laser e Tecnologias',
        short_description: 'Plataforma multitecnologia a laser voltada a diferentes cuidados estéticos e dermatofuncionais.',
        approved_info: 'A indicação e a disponibilidade da plataforma são confirmadas diretamente com a equipe da unidade.',
        evaluation_guidance: 'Consulte nossa equipe para verificar a agenda disponível e solicitar avaliação.',
        image_url: tecFotonaImg,
        image_kind: 'editorial',
        is_featured: 1,
        status: 'on_request',
      },
      {
        slug: 'tecnologia-lavieen',
        name: 'Lavieen',
        category: 'Laser e Tecnologias',
        short_description: 'Tecnologia a laser dedicada à uniformidade, textura e luminosidade natural da pele.',
        approved_info: 'Protocolo conduzido mediante avaliação prévia da pele e verificação de agenda na unidade.',
        evaluation_guidance: 'Entre em contato para consultar disponibilidade e agendar uma conversa de avaliação.',
        image_url: tecLavieenImg,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'on_request',
      },
      {
        slug: 'tecnologia-ipro',
        name: 'IPro',
        category: 'Laser e Tecnologias',
        short_description: 'Tecnologia estética complementar integrada aos cuidados personalizados da unidade.',
        approved_info: 'Detalhes técnicos e disponibilidade de agenda são apresentados pela equipe durante a avaliação.',
        evaluation_guidance: 'Consulte disponibilidade pelo nosso canal oficial de atendimento.',
        image_url: tecIproImg,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'on_request',
      },
      {
        slug: 'tecnologia-hidro',
        name: 'Hidro',
        category: 'Laser e Tecnologias',
        short_description: 'Tecnologia voltada à higienização profunda, hidratação e preparo delicado da pele.',
        approved_info: 'A disponibilidade e a adequação ao seu momento de cuidado são avaliadas pela equipe da unidade.',
        evaluation_guidance: 'Solicite sua avaliação para saber quando o atendimento está disponível.',
        image_url: tecHidroImg,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'on_request',
      },

      // REMOÇÃO E CUIDADOS
      {
        slug: 'remocao-de-tatuagem',
        name: 'Remoção de tatuagem',
        category: 'Remoção e Cuidados',
        short_description: 'Atendimento especializado com tecnologia a laser para remoção gradual de pigmentos.',
        approved_info: 'Cada caso é analisado presencialmente considerando características do pigmento e da pele, com orientações transparentes.',
        evaluation_guidance: 'Envie sua solicitação pelo formulário para consultar disponibilidade e agendar avaliação.',
        image_url: remocaoImg,
        image_kind: 'editorial',
        is_featured: 1,
        status: 'on_request',
      },

      // ODONTOLOGIA
      {
        slug: 'extracao-de-siso',
        name: 'Extração de siso',
        category: 'Odontologia',
        short_description: 'Atendimento odontológico cirúrgico realizado com planejamento, cuidado e acolhimento.',
        approved_info: 'Avaliação clínica e documental conduzida por cirurgião-dentista habilitado na unidade de São Caetano do Sul.',
        evaluation_guidance: 'Agende uma consulta odontológica de avaliação pelo WhatsApp oficial.',
        image_url: extracaoSisoImg,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'available',
      },
      {
        slug: 'alinhadores-invisiveis',
        name: 'Alinhadores invisíveis',
        category: 'Odontologia',
        short_description: 'Solução ortodôntica discreta e confortável para o alinhamento gradual do sorriso.',
        approved_info: 'O planejamento ortodôntico é desenvolvido de forma personalizada após avaliação odontológica presencial.',
        evaluation_guidance: 'Solicite sua avaliação com nossa equipe de odontologia para conhecer o processo.',
        image_url: alinhadoresImg,
        image_kind: 'editorial',
        is_featured: 1,
        status: 'available',
      },
      {
        slug: 'clareamento-dental',
        name: 'Clareamento dental',
        category: 'Odontologia',
        short_description: 'Cuidado estético voltado à luminosidade e naturalidade do sorriso com acompanhamento odontológico.',
        approved_info: 'Conduzido após avaliação da saúde bucal para garantir segurança e respeito à estrutura dentária.',
        evaluation_guidance: 'Entre em contato para agendar sua avaliação odontológica na unidade.',
        image_url: clareamentoImg,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'available',
      },
      {
        slug: 'facetas-em-resina',
        name: 'Facetas em resina',
        category: 'Odontologia',
        short_description: 'Reabilitação estética do sorriso com foco em harmonia, proporção e aspecto natural.',
        approved_info: 'O desenho e o planejamento das facetas são definidos de maneira individual em consulta presencial.',
        evaluation_guidance: 'Solicite sua avaliação odontológica para conversar sobre as possibilidades para o seu sorriso.',
        image_url: facetasImg,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'available',
      },
      {
        slug: 'restauracao-resina-composta',
        name: 'Restauração com resina composta',
        category: 'Odontologia',
        short_description: 'Cuidado odontológico funcional e estético para preservação e harmonia da estrutura dental.',
        approved_info: 'Avaliação e execução realizadas com atenção aos detalhes anatômicos e ao conforto do paciente.',
        evaluation_guidance: 'Agende sua avaliação presencial junto à equipe de odontologia.',
        image_url: restauracaoImg,
        image_kind: 'editorial',
        is_featured: 0,
        status: 'available',
      },
    ];

    seedTreatments.forEach((t, idx) => {
      insertTreatment.run(
        t.slug,
        t.name,
        t.category,
        t.short_description,
        t.approved_info,
        t.evaluation_guidance,
        t.image_url,
        t.image_kind,
        t.is_featured,
        t.status,
        idx + 1
      );
    });
  }

  const galleryCount = db
    .prepare('SELECT COUNT(*) as total FROM gallery_items')
    .get() as { total: number };

  if (galleryCount.total === 0) {
    insertDefaultRealGallery();
  }
}

const REAL_SPACE_GALLERY = [
  {
    title: 'Recepção e Identidade NovaFace',
    caption:
      'Parede em verde suave com a marca NovaFace, aparador em madeira clara, pufes aconchegantes e composição floral de boas-vindas.',
    image_url: '/src/assets/images/real_recepcao_marca_nf.jpg',
    media_classification: 'fotografia_autorizada',
  },
  {
    title: 'Sala de Atendimento — Maca e Lavatório',
    caption:
      'Ambiente reservado com porta deslizante em verde sálvia, enxoval acolhedor, cuba em cobre e iluminação serena para procedimentos.',
    image_url: '/src/assets/images/real_sala_atendimento_1.jpg',
    media_classification: 'fotografia_autorizada',
  },
  {
    title: 'Área de Espera',
    caption:
      'Poltronas em madeira com estofamento verde e almofadas florais, mesas de apoio e quadros botânicos dourados para aguardar com calma.',
    image_url: '/src/assets/images/real_area_espera.jpg',
    media_classification: 'fotografia_autorizada',
  },
  {
    title: 'Recepção e Acolhimento — Visão Geral',
    caption:
      'Integração completa entre a área de espera, o arco floral de entrada, espelho amplo e a parede institucional NovaFace.',
    image_url: '/src/assets/images/real_recepcao_ampla.jpg',
    media_classification: 'fotografia_autorizada',
  },
  {
    title: 'Ambiente Clínico e Consultório',
    caption:
      'Sala climatizada e estruturada para avaliações presenciais e cuidados estéticos com conforto e privacidade.',
    image_url: '/src/assets/images/real_sala_atendimento_2.jpg',
    media_classification: 'fotografia_autorizada',
  },
  {
    title: 'Detalhes da Sala e Lavatório',
    caption:
      'Bancada com cuba em cobre e torneira dourada, prateleiras organizadas e decoração botânica suave no interior da sala de atendimento.',
    image_url: '/src/assets/images/real_detalhe_lavatorio_sala.jpg',
    media_classification: 'fotografia_autorizada',
  },
  {
    title: 'Bancada de Preparo e Organização Clínica',
    caption:
      'Mobiliário planejado, insumos organizados e normas de biossegurança visíveis para atendimentos seguros e criteriosos.',
    image_url: '/src/assets/images/real_bancada_clinica.jpg',
    media_classification: 'fotografia_autorizada',
  },
  {
    title: 'Cantinho do Café',
    caption:
      'Espaço dedicado para oferecer café e água aos pacientes com carinho e hospitalidade desde a chegada.',
    image_url: '/src/assets/images/real_cantinho_cafe.jpg',
    media_classification: 'fotografia_autorizada',
  },
  {
    title: 'Espelho e Composição da Recepção',
    caption:
      'Espelho de corpo inteiro, arco de flores e aparador com água aromatizada que compõem a atmosfera acolhedora da unidade.',
    image_url: '/src/assets/images/real_espelho_decoracao.jpg',
    media_classification: 'fotografia_autorizada',
  },
  {
    title: 'Prateleiras e Detalhes Florais',
    caption:
      'Estantes circulares com curadoria de cuidados e moldura floral que trazem delicadeza e identidade ao espaço.',
    image_url: '/src/assets/images/real_estante_floral.jpg',
    media_classification: 'fotografia_autorizada',
  },
];

function insertDefaultRealGallery(): void {
  const insertGallery = db.prepare(`
    INSERT INTO gallery_items (title, caption, image_url, media_classification, is_active, display_order)
    VALUES (?, ?, ?, ?, 1, ?)
  `);
  REAL_SPACE_GALLERY.forEach((item, idx) => {
    insertGallery.run(
      item.title,
      item.caption,
      item.image_url,
      item.media_classification,
      idx + 1
    );
  });
}

function migrateVisualAssets2_0(): void {
  const settings = db
    .prepare('SELECT hero_image_url FROM institutional_settings WHERE id = 1')
    .get() as { hero_image_url?: string } | undefined;

  if (
    settings &&
    (!settings.hero_image_url ||
      settings.hero_image_url.includes('hero_novaface_space_1796267110571'))
  ) {
    db.prepare(
      'UPDATE institutional_settings SET hero_image_url = ? WHERE id = 1'
    ).run('/src/assets/images/real_recepcao_ampla.jpg');
  }

  // Replace legacy placeholder gallery items with the 10 treated real photos
  const legacyGallery = db
    .prepare(
      `SELECT COUNT(*) as total FROM gallery_items
       WHERE image_url LIKE '%space_atendimento_1796267111923%'
          OR image_url LIKE '%space_recepcao_1796267112734%'
          OR image_url LIKE '%space_espera_1796267113014%'`
    )
    .get() as { total: number };

  if (legacyGallery.total > 0) {
    db.prepare(
      `DELETE FROM gallery_items
       WHERE image_url LIKE '%space_atendimento_1796267111923%'
          OR image_url LIKE '%space_recepcao_1796267112734%'
          OR image_url LIKE '%space_espera_1796267113014%'`
    ).run();

    const remaining = db
      .prepare('SELECT COUNT(*) as total FROM gallery_items')
      .get() as { total: number };

    if (remaining.total === 0) {
      insertDefaultRealGallery();
    } else {
      const insertGallery = db.prepare(`
        INSERT INTO gallery_items (title, caption, image_url, media_classification, is_active, display_order)
        VALUES (?, ?, ?, ?, 1, ?)
      `);
      REAL_SPACE_GALLERY.forEach((item, idx) => {
        const exists = db
          .prepare('SELECT id FROM gallery_items WHERE image_url = ?')
          .get(item.image_url);
        if (!exists) {
          insertGallery.run(
            item.title,
            item.caption,
            item.image_url,
            item.media_classification,
            idx + 1
          );
        }
      });
    }
  }

  // Update legacy example treatment images & featured selection to dedicated AI procedure visuals
  const legacyTreatmentImgMap: Record<string, string> = {
    'harmonizacao-facial': '/src/assets/images/proc_harmonizacao_facial_1796269657370.jpg',
    'preenchimento': '/src/assets/images/proc_harmonizacao_facial_1796269657370.jpg',
    'preenchimento-labial': '/src/assets/images/proc_preenchimento_labial_1796269656096.jpg',
    'toxina-botulinica': '/src/assets/images/proc_harmonizacao_facial_1796269657370.jpg',
    'botox-regioes-olhos-testa': '/src/assets/images/proc_harmonizacao_facial_1796269657370.jpg',
    'fios-de-pdo': '/src/assets/images/proc_harmonizacao_facial_1796269657370.jpg',
    'bioestimuladores': '/src/assets/images/proc_preenchimento_labial_1796269656096.jpg',
    'morpheus-8': '/src/assets/images/proc_laser_tecnologia_1796269659071.jpg',
    'laser-co2-fracionado': '/src/assets/images/proc_laser_tecnologia_1796269659071.jpg',
    'peeling-de-hollywood': '/src/assets/images/proc_preenchimento_labial_1796269656096.jpg',
    'endolift-facial': '/src/assets/images/proc_laser_tecnologia_1796269659071.jpg',
    'estetica-corporal': '/src/assets/images/proc_estetica_corporal_1796269658084.jpg',
    'harmonizacao-glutea': '/src/assets/images/proc_estetica_corporal_1796269658084.jpg',
    'harmonizacao-intima': '/src/assets/images/proc_estetica_corporal_1796269658084.jpg',
    'criolipolise': '/src/assets/images/proc_estetica_corporal_1796269658084.jpg',
    'ozonioterapia': '/src/assets/images/proc_estetica_corporal_1796269658084.jpg',
    'depilacao-a-laser': '/src/assets/images/proc_estetica_corporal_1796269658084.jpg',
    'tecnologia-co2-fracionado': '/src/assets/images/proc_laser_tecnologia_1796269659071.jpg',
    'tecnologia-endolift': '/src/assets/images/proc_laser_tecnologia_1796269659071.jpg',
    'tecnologia-fotona': '/src/assets/images/proc_laser_tecnologia_1796269659071.jpg',
    'tecnologia-lavieen': '/src/assets/images/proc_laser_tecnologia_1796269659071.jpg',
    'tecnologia-ipro': '/src/assets/images/proc_laser_tecnologia_1796269659071.jpg',
    'tecnologia-hidro': '/src/assets/images/proc_laser_tecnologia_1796269659071.jpg',
    'remocao-de-tatuagem': '/src/assets/images/proc_remocao_cuidados_1796269659963.jpg',
    'extracao-de-siso': '/src/assets/images/proc_odontologia_estetica_1796269666540.jpg',
    'alinhadores-invisiveis': '/src/assets/images/proc_odontologia_estetica_1796269666540.jpg',
    'clareamento-dental': '/src/assets/images/proc_odontologia_estetica_1796269666540.jpg',
    'facetas-em-resina': '/src/assets/images/proc_odontologia_estetica_1796269666540.jpg',
    'restauracao-resina-composta': '/src/assets/images/proc_odontologia_estetica_1796269666540.jpg',
  };

  const hasLegacyTreatmentImgs = db
    .prepare(
      `SELECT COUNT(*) as total FROM treatments
       WHERE image_url LIKE '%treatment_facial_care_1796267112726%'
          OR image_url LIKE '%treatment_dental_aesthetics_1796267112335%'`
    )
    .get() as { total: number };

  if (hasLegacyTreatmentImgs.total > 0) {
    const updateTreat = db.prepare(
      `UPDATE treatments
       SET image_url = ?, image_kind = 'editorial'
       WHERE slug = ?
         AND (image_url IS NULL
              OR image_url LIKE '%treatment_facial_care_1796267112726%'
              OR image_url LIKE '%treatment_dental_aesthetics_1796267112335%')`
    );
    Object.entries(legacyTreatmentImgMap).forEach(([slug, url]) => {
      updateTreat.run(url, slug);
    });

    // Ensure the 6 featured treatments on HomePage represent distinct categories & images
    const featuredSlugs = [
      'harmonizacao-facial',
      'preenchimento-labial',
      'estetica-corporal',
      'tecnologia-fotona',
      'remocao-de-tatuagem',
      'alinhadores-invisiveis',
    ];
    db.prepare(
      `UPDATE treatments SET is_featured = 0 WHERE slug IN ('toxina-botulinica', 'bioestimuladores', 'clareamento-dental')`
    ).run();
    const setFeat = db.prepare(
      `UPDATE treatments SET is_featured = 1 WHERE slug = ?`
    );
    featuredSlugs.forEach((s) => setFeat.run(s));
  }
}

const EXCLUSIVE_TREATMENT_IMAGE_MAP: Record<string, string> = {
  'harmonizacao-facial': '/src/assets/images/proc_harmonizacao_facial_1796269657370.jpg',
  'preenchimento': '/src/assets/images/svc_preenchimento.jpg',
  'preenchimento-labial': '/src/assets/images/proc_preenchimento_labial_1796269656096.jpg',
  'toxina-botulinica': '/src/assets/images/svc_toxina_botulinica.jpg',
  'botox-regioes-olhos-testa': '/src/assets/images/svc_botox_olhos_testa.jpg',
  'fios-de-pdo': '/src/assets/images/svc_fios_pdo_1796270316787.jpg',
  'bioestimuladores': '/src/assets/images/svc_bioestimuladores.jpg',
  'morpheus-8': '/src/assets/images/svc_morpheus_8_1796270316854.jpg',
  'laser-co2-fracionado': '/src/assets/images/svc_laser_co2_fracionado.jpg',
  'peeling-de-hollywood': '/src/assets/images/svc_peeling_hollywood.jpg',
  'endolift-facial': '/src/assets/images/svc_endolift_facial_1796270319053.jpg',
  'estetica-corporal': '/src/assets/images/proc_estetica_corporal_1796269658084.jpg',
  'harmonizacao-glutea': '/src/assets/images/svc_harmonizacao_glutea_1796270317660.jpg',
  'harmonizacao-intima': '/src/assets/images/svc_harmonizacao_intima_1796270316821.jpg',
  'criolipolise': '/src/assets/images/svc_criolipolise_1796270318958.jpg',
  'ozonioterapia': '/src/assets/images/svc_ozonioterapia.jpg',
  'depilacao-a-laser': '/src/assets/images/svc_depilacao_laser.jpg',
  'tecnologia-co2-fracionado': '/src/assets/images/svc_tecnologia_co2.jpg',
  'tecnologia-endolift': '/src/assets/images/svc_tecnologia_endolift.jpg',
  'tecnologia-fotona': '/src/assets/images/proc_laser_tecnologia_1796269659071.jpg',
  'tecnologia-lavieen': '/src/assets/images/svc_tecnologia_lavieen.jpg',
  'tecnologia-ipro': '/src/assets/images/svc_tecnologia_ipro.jpg',
  'tecnologia-hidro': '/src/assets/images/svc_tecnologia_hidro.jpg',
  'remocao-de-tatuagem': '/src/assets/images/proc_remocao_cuidados_1796269659963.jpg',
  'extracao-de-siso': '/src/assets/images/svc_extracao_siso.jpg',
  'alinhadores-invisiveis': '/src/assets/images/proc_odontologia_estetica_1796269666540.jpg',
  'clareamento-dental': '/src/assets/images/svc_clareamento_dental.jpg',
  'facetas-em-resina': '/src/assets/images/svc_facetas_resina.jpg',
  'restauracao-resina-composta': '/src/assets/images/svc_restauracao_resina.jpg',
};

function migrateVisualAssetsCatalogComplete(): void {
  const settingsRow = db
    .prepare('SELECT logo_url FROM institutional_settings WHERE id = 1')
    .get() as { logo_url?: string } | undefined;

  const officialLogoPath =
    '/assets/aistudio/1c29a27056607b71d8b678056e3731a7ea2488893b063d0b5cf9b74f5cbab16d__1__ca3c6630.png';

  if (
    settingsRow &&
    (!settingsRow.logo_url ||
      settingsRow.logo_url.includes('logo-circular-transparente') ||
      settingsRow.logo_url.includes('novaface_logo_oficial') ||
      settingsRow.logo_url !== officialLogoPath)
  ) {
    db.prepare(
      'UPDATE institutional_settings SET logo_url = ? WHERE id = 1'
    ).run(officialLogoPath);
  }

  const updateExclusive = db.prepare(`
    UPDATE treatments
    SET image_url = ?, image_kind = 'editorial'
    WHERE slug = ?
      AND image_kind != 'authorized_photo'
      AND (image_url IS NULL OR image_url != ?)
  `);

  Object.entries(EXCLUSIVE_TREATMENT_IMAGE_MAP).forEach(([slug, url]) => {
    updateExclusive.run(url, slug, url);
  });
}

export function getSettings(): InstitutionalSettings {
  return db
    .prepare('SELECT * FROM institutional_settings WHERE id = 1')
    .get() as unknown as InstitutionalSettings;
}

export function getProfessionals(includeInactive = false): Professional[] {
  const sql = includeInactive
    ? 'SELECT * FROM professionals ORDER BY display_order ASC, id ASC'
    : 'SELECT * FROM professionals WHERE is_active = 1 ORDER BY display_order ASC, id ASC';
  const rows = db.prepare(sql).all() as Array<Record<string, unknown>>;
  return rows.map((r) => ({
    id: Number(r.id),
    slug: String(r.slug),
    name: String(r.name),
    role_title: String(r.role_title),
    registry: String(r.registry ?? ''),
    specialty_area: String(r.specialty_area),
    bio: String(r.bio ?? ''),
    photo_url: r.photo_url ? String(r.photo_url) : null,
    is_active: Boolean(r.is_active),
    display_order: Number(r.display_order),
  }));
}

export function getTreatments(includeInactive = false): Treatment[] {
  const sql = includeInactive
    ? `SELECT t.*, p.name AS professional_name, p.role_title AS professional_role, p.registry AS professional_registry
       FROM treatments t
       LEFT JOIN professionals p ON t.professional_id = p.id AND p.is_active = 1
       ORDER BY t.display_order ASC, t.id ASC`
    : `SELECT t.*, p.name AS professional_name, p.role_title AS professional_role, p.registry AS professional_registry
       FROM treatments t
       LEFT JOIN professionals p ON t.professional_id = p.id AND p.is_active = 1
       WHERE t.is_active = 1
       ORDER BY t.display_order ASC, t.id ASC`;
  const rows = db.prepare(sql).all() as Array<Record<string, unknown>>;
  return rows.map((r) => ({
    id: Number(r.id),
    slug: String(r.slug),
    name: String(r.name),
    category: r.category as Treatment['category'],
    short_description: String(r.short_description),
    approved_info: String(r.approved_info),
    evaluation_guidance: String(r.evaluation_guidance),
    image_url: r.image_url ? String(r.image_url) : null,
    image_kind: (r.image_kind as Treatment['image_kind']) || 'none',
    professional_id: r.professional_id ? Number(r.professional_id) : null,
    professional_name: r.professional_name ? String(r.professional_name) : null,
    professional_role: r.professional_role ? String(r.professional_role) : null,
    professional_registry: r.professional_registry ? String(r.professional_registry) : null,
    is_active: Boolean(r.is_active),
    is_featured: Boolean(r.is_featured),
    status: (r.status as Treatment['status']) || 'available',
    display_order: Number(r.display_order),
  }));
}

export function getGalleryItems(includeInactive = false): GalleryItem[] {
  const sql = includeInactive
    ? 'SELECT * FROM gallery_items ORDER BY display_order ASC, id ASC'
    : 'SELECT * FROM gallery_items WHERE is_active = 1 ORDER BY display_order ASC, id ASC';
  const rows = db.prepare(sql).all() as Array<Record<string, unknown>>;
  return rows.map((r) => ({
    id: Number(r.id),
    title: String(r.title),
    caption: String(r.caption),
    image_url: String(r.image_url),
    media_classification: (r.media_classification as GalleryItem['media_classification']) || 'referencia_ambiente',
    is_active: Boolean(r.is_active),
    display_order: Number(r.display_order),
  }));
}

export function getEvaluationRequests(): EvaluationRequest[] {
  const rows = db
    .prepare('SELECT * FROM evaluation_requests ORDER BY created_at DESC, id DESC')
    .all() as Array<Record<string, unknown>>;
  return rows.map((r) => ({
    id: Number(r.id),
    client_name: String(r.client_name),
    procedure_name: String(r.procedure_name),
    treatment_id: r.treatment_id ? Number(r.treatment_id) : null,
    preferred_period: String(r.preferred_period),
    message: String(r.message ?? ''),
    lgpd_consent: Boolean(r.lgpd_consent),
    status: (r.status as EvaluationRequest['status']) || 'novo',
    admin_notes: String(r.admin_notes ?? ''),
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
  }));
}

export function getBeforeAfterCases(includeHidden = false): BeforeAfterCase[] {
  const sql = includeHidden
    ? 'SELECT * FROM before_after_cases ORDER BY display_order ASC, id ASC'
    : `SELECT id, category, title, caption, before_image_url, after_image_url, is_authorized, is_active, display_order
       FROM before_after_cases
       WHERE is_active = 1 AND is_authorized = 1
       ORDER BY display_order ASC, id ASC`;
  const rows = db.prepare(sql).all() as Array<Record<string, unknown>>;
  return rows.map((r) => {
    const base: BeforeAfterCase = {
      id: Number(r.id),
      category: r.category as BeforeAfterCase['category'],
      title: String(r.title),
      caption: String(r.caption ?? ''),
      before_image_url: String(r.before_image_url),
      after_image_url: String(r.after_image_url),
      is_authorized: Boolean(r.is_authorized),
      is_active: Boolean(r.is_active),
      display_order: Number(r.display_order),
    };
    if (includeHidden) {
      base.authorization_note = String(r.authorization_note ?? '');
      base.created_at = String(r.created_at ?? '');
    }
    return base;
  });
}

