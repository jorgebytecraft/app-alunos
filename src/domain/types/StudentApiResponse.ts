/*DTO API Response*/
// Representa a estrutura dos dados recebidos da API
export interface StudentApiResponse {
  id: number;
  nome: string;
  email: string;
  curso: string;
  dataNascimento: string;
  cnpj: string;
}
