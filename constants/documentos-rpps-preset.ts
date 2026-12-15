export type CategoriaServidor = 'ativos' | 'aposentados' | 'pensionistas';

export interface DocumentoItem {
  id: string;
  name: string;
  description: string;
  required: boolean;
  order: number;
}

// Depois aprender o que é Record<K, T> e como funciona
export type DocumentacaoPorCategoria = Record<CategoriaServidor, DocumentoItem[]>;

// É um preset que pode ser usado como valor e apagado e alterado facilmente para servir de molde para cada categoria de servidor.
export const DOCUMENTACAO_INICIAL_PRESET: DocumentacaoPorCategoria = {
  ativos: [
    {
      id: "ativos-doc-identidade",
      name: "Documento de Identidade (RG ou CNH)",
      description: "Frente e verso legíveis com foto atualizada.",
      required: true,
      order: 1,
    },
    {
      id: "ativos-cpf",
      name: "Comprovante de CPF",
      description: "Dispensado caso já conste no documento de identidade.",
      required: false,
      order: 2,
    },
    {
      id: "ativos-residencia",
      name: "Comprovante de Residência",
      description: "Conta de água, luz ou telefone emitida nos últimos 90 dias.",
      required: true,
      order: 3,
    },
    {
      id: "ativos-certidao-civil",
      name: "Certidão de Nascimento ou Casamento",
      description: "Ou declaração de união estável, conforme o estado civil.",
      required: true,
      order: 4,
    },
    {
      id: "ativos-pis-pasep",
      name: "PIS / PASEP / NIT",
      description: "Comprovante de inscrição atualizado.",
      required: true,
      order: 5,
    },
    {
      id: "ativos-termo-posse",
      name: "Portaria de Nomeação / Termo de Posse",
      description: "Documento comprobatório de ingresso no serviço público.",
      required: true,
      order: 6,
    },
    {
      id: "ativos-contracheque",
      name: "Último Contracheque",
      description: "Holerite referente ao último mês recebido.",
      required: false,
      order: 7,
    },
    {
      id: "ativos-dependentes",
      name: "Documentos dos Dependentes",
      description: "RG, CPF ou certidão de nascimento dos dependentes previdenciários.",
      required: false,
      order: 8,
    },
  ],
  aposentados: [
    {
      id: "aposentados-doc-identidade",
      name: "Documento de Identidade (RG ou CNH)",
      description: "Frente e verso legíveis com foto atualizada.",
      required: true,
      order: 1,
    },
    {
      id: "aposentados-cpf",
      name: "Comprovante de CPF",
      description: "Dispensado caso já conste no documento de identidade.",
      required: false,
      order: 2,
    },
    {
      id: "aposentados-residencia",
      name: "Comprovante de Residência",
      description: "Emitido nos últimos 90 dias ou declaração de residência.",
      required: true,
      order: 3,
    },
    {
      id: "aposentados-certidao-civil",
      name: "Certidão de Nascimento ou Casamento",
      description: "Ou averbação de divórcio / certidão de óbito do cônjuge.",
      required: true,
      order: 4,
    },
    {
      id: "aposentados-portaria",
      name: "Portaria / Ato de Aposentadoria",
      description: "Publicação oficial do ato concessório de aposentadoria.",
      required: true,
      order: 5,
    },
    {
      id: "aposentados-prova-vida",
      name: "Foto / Selfie para Prova de Vida",
      description: "Foto segurando o documento oficial de identidade.",
      required: false,
      order: 6,
    },
    {
      id: "aposentados-dependentes",
      name: "Documentos dos Dependentes",
      description: "RG, CPF ou certidão de nascimento dos dependentes cadastrados.",
      required: false,
      order: 7,
    },
  ],
  pensionistas: [
    {
      id: "pensionistas-doc-identidade",
      name: "Documento de Identidade (RG ou CNH)",
      description: "Frente e verso legíveis do(a) pensionista.",
      required: true,
      order: 1,
    },
    {
      id: "pensionistas-cpf",
      name: "Comprovante de CPF",
      description: "Dispensado caso já conste no documento de identidade.",
      required: false,
      order: 2,
    },
    {
      id: "pensionistas-residencia",
      name: "Comprovante de Residência",
      description: "Emitido nos últimos 90 dias ou declaração de residência.",
      required: true,
      order: 3,
    },
    {
      id: "pensionistas-certidao-civil",
      name: "Certidão de Nascimento ou Casamento Atualizada",
      description: "Para comprovação de vínculo e estado civil atual.",
      required: true,
      order: 4,
    },
    {
      id: "pensionistas-certidao-obito",
      name: "Certidão de Óbito do(a) Instituidor(a)",
      description: "Certidão de óbito do servidor segurado.",
      required: true,
      order: 5,
    },
    {
      id: "pensionistas-ato-pensao",
      name: "Portaria / Ato de Concessão de Pensão",
      description: "Publicação oficial que concedeu o benefício de pensão.",
      required: true,
      order: 6,
    },
    {
      id: "pensionistas-declaracao-dependencia",
      name: "Declaração de Dependência / Escolaridade",
      description: "Aplicável a filhos dependentes ou pensionistas sob tutela.",
      required: false,
      order: 7,
    },
  ],
};