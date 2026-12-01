export type CategoriaServidor = 'ativos' | 'aposentados' | 'pensionistas';

export interface DocumentoItem {
  id: string;
  nome: string;
  descricao: string;
  obrigatorio: boolean;
  ordem: number;
}

// Depois aprender o que é Record<K, T> e como funciona
export type DocumentacaoPorCategoria = Record<CategoriaServidor, DocumentoItem[]>;

export const DOCUMENTACAO_INICIAL_PRESET: DocumentacaoPorCategoria = {
  ativos: [
    {
      id: "ativos-doc-identidade",
      nome: "Documento de Identidade (RG ou CNH)",
      descricao: "Frente e verso legíveis com foto atualizada.",
      obrigatorio: true,
      ordem: 1,
    },
    {
      id: "ativos-cpf",
      nome: "Comprovante de CPF",
      descricao: "Dispensado caso já conste no documento de identidade.",
      obrigatorio: false,
      ordem: 2,
    },
    {
      id: "ativos-residencia",
      nome: "Comprovante de Residência",
      descricao: "Conta de água, luz ou telefone emitida nos últimos 90 dias.",
      obrigatorio: true,
      ordem: 3,
    },
    {
      id: "ativos-certidao-civil",
      nome: "Certidão de Nascimento ou Casamento",
      descricao: "Ou declaração de união estável, conforme o estado civil.",
      obrigatorio: true,
      ordem: 4,
    },
    {
      id: "ativos-pis-pasep",
      nome: "PIS / PASEP / NIT",
      descricao: "Comprovante de inscrição atualizado.",
      obrigatorio: true,
      ordem: 5,
    },
    {
      id: "ativos-termo-posse",
      nome: "Portaria de Nomeação / Termo de Posse",
      descricao: "Documento comprobatório de ingresso no serviço público.",
      obrigatorio: true,
      ordem: 6,
    },
    {
      id: "ativos-contracheque",
      nome: "Último Contracheque",
      descricao: "Holerite referente ao último mês recebido.",
      obrigatorio: false,
      ordem: 7,
    },
    {
      id: "ativos-dependentes",
      nome: "Documentos dos Dependentes",
      descricao: "RG, CPF ou certidão de nascimento dos dependentes previdenciários.",
      obrigatorio: false,
      ordem: 8,
    },
  ],
  aposentados: [
    {
      id: "aposentados-doc-identidade",
      nome: "Documento de Identidade (RG ou CNH)",
      descricao: "Frente e verso legíveis com foto atualizada.",
      obrigatorio: true,
      ordem: 1,
    },
    {
      id: "aposentados-cpf",
      nome: "Comprovante de CPF",
      descricao: "Dispensado caso já conste no documento de identidade.",
      obrigatorio: false,
      ordem: 2,
    },
    {
      id: "aposentados-residencia",
      nome: "Comprovante de Residência",
      descricao: "Emitido nos últimos 90 dias ou declaração de residência.",
      obrigatorio: true,
      ordem: 3,
    },
    {
      id: "aposentados-certidao-civil",
      nome: "Certidão de Nascimento ou Casamento",
      descricao: "Ou averbação de divórcio / certidão de óbito do cônjuge.",
      obrigatorio: true,
      ordem: 4,
    },
    {
      id: "aposentados-portaria",
      nome: "Portaria / Ato de Aposentadoria",
      descricao: "Publicação oficial do ato concessório de aposentadoria.",
      obrigatorio: true,
      ordem: 5,
    },
    {
      id: "aposentados-prova-vida",
      nome: "Foto / Selfie para Prova de Vida",
      descricao: "Foto segurando o documento oficial de identidade.",
      obrigatorio: false,
      ordem: 6,
    },
    {
      id: "aposentados-dependentes",
      nome: "Documentos dos Dependentes",
      descricao: "RG, CPF ou certidão de nascimento dos dependentes cadastrados.",
      obrigatorio: false,
      ordem: 7,
    },
  ],
  pensionistas: [
    {
      id: "pensionistas-doc-identidade",
      nome: "Documento de Identidade (RG ou CNH)",
      descricao: "Frente e verso legíveis do(a) pensionista.",
      obrigatorio: true,
      ordem: 1,
    },
    {
      id: "pensionistas-cpf",
      nome: "Comprovante de CPF",
      descricao: "Dispensado caso já conste no documento de identidade.",
      obrigatorio: false,
      ordem: 2,
    },
    {
      id: "pensionistas-residencia",
      nome: "Comprovante de Residência",
      descricao: "Emitido nos últimos 90 dias ou declaração de residência.",
      obrigatorio: true,
      ordem: 3,
    },
    {
      id: "pensionistas-certidao-civil",
      nome: "Certidão de Nascimento ou Casamento Atualizada",
      descricao: "Para comprovação de vínculo e estado civil atual.",
      obrigatorio: true,
      ordem: 4,
    },
    {
      id: "pensionistas-certidao-obito",
      nome: "Certidão de Óbito do(a) Instituidor(a)",
      descricao: "Certidão de óbito do servidor segurado.",
      obrigatorio: true,
      ordem: 5,
    },
    {
      id: "pensionistas-ato-pensao",
      nome: "Portaria / Ato de Concessão de Pensão",
      descricao: "Publicação oficial que concedeu o benefício de pensão.",
      obrigatorio: true,
      ordem: 6,
    },
    {
      id: "pensionistas-declaracao-dependencia",
      nome: "Declaração de Dependência / Escolaridade",
      descricao: "Aplicável a filhos dependentes ou pensionistas sob tutela.",
      obrigatorio: false,
      ordem: 7,
    },
  ],
};