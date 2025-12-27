'use client';

import React, { useState } from 'react';

const meses = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"
];

// Texto base que você enviou (com as tags de substituição lógica)
const TEMPLATE_BASE = `-- RECIBO DE VALE-TRANSPORTE
Eu ,JOSE FERNANDO, recebi da VINICIUS PORTARIA , o valor de R$ 174,00(Cento e setenta e quatro reais) em moeda corrente, referente ao reembolso do Vale Transporte do dia [DATA_INI] a [DATA_FIM]. Estou ciente de que se fizer uso indevido do mesmo, poderei ser advertido (a) ou até suspenso.
Quantidade		Tipo				Valor Unitário		Total
30                  	  MUNICIPAL	                                	  5,80                                	174,00
Estou ciente de que o Vale-Transporte não utilizado por motivo de faltas será descontado em seu valor integral.
Diadema, [DIA_ASS] de [MES_NOME] de [ANO]

ASSINATURA:.......................................................................................................
`;

// Lista de nomes para gerar todos os recibos no mesmo bloco mensal
const FUNCIONARIOS = [
  { nome: "JOSE FERNANDO", valor: "174,00", extenso: "Cento e setenta e quatro reais", qtd: "30", tipo: "MUNICIPAL", unit: "5,80" },
  { nome: "PAULO SERGIO", valor: "174,00", extenso: "Cento e setenta e quatro reais", qtd: "30", tipo: "MUNICIPAL", unit: "5,80" },
  { nome: "GILBERTO", valor: "174,00", extenso: "cento e setenta e quatro reais", qtd: "30", tipo: "Trolebus", unit: "5,80" },
  { nome: "ISMAEL BRITO DA SILVA", valor: "116,00", extenso: "cento e dezesseis reais", qtd: "20", tipo: "Trolebus", unit: "5,80", especial: true }, // Início dia 18
  { nome: "FERNANDO DELFINO", valor: "174,00", extenso: "cento e setenta e quatro reais", qtd: "30", tipo: "Trolebus", unit: "5,80" },
  { nome: "FRANCISCO GILVAN SILVA", valor: "174,00", extenso: "cento e setenta e quatro reais", qtd: "30", tipo: "Trolebus", unit: "5,80" },
  { nome: "ANDRE SALES DO PATROCINIO", valor: "174,00", extenso: "Cento e setenta e quatro reais", qtd: "30", tipo: "Trolebus", unit: "5,80" },
  { nome: "MARCELO DE MENEZES", valor: "174,00", extenso: "cento e setenta e quatro reais", qtd: "30", tipo: "Trolebus", unit: "5,80" },
  { nome: "FELIPE DA SILVA", valor: "58,00", extenso: "Cinquenta e oito reais", qtd: "10", tipo: "Trolebus", unit: "5,80" },
  { nome: "JOSIVALDO", valor: "174,00", extenso: "cento e setenta e quatro reais", qtd: "30", tipo: "Trolebus", unit: "5,80" },
  { nome: "NELCIDE", valor: "174,00", extenso: "cento e setenta e quatro reais", qtd: "30", tipo: "Trolebus", unit: "5,80" },
  { nome: "ELIAS", valor: "204,80", extenso: "duzentos e quatro reais e oitenta centavos", qtd: "32", tipo: "MUNICIPAL", unit: "6,40" },
];

export default function GeradorRecibos() {
  const [anoInicio, setAnoInicio] = useState(2026);

  const gerarDadosParaMes = (mesIndex: any, ano: any) => {
    const dataAssinatura = `06 de ${meses[mesIndex]} de ${ano}`;
    const dataIni = `07/${String(mesIndex + 1).padStart(2, '0')}/${ano}`;
    
    // Lógica para o próximo mês
    let proximoMes = mesIndex + 2;
    let anoFim = ano;
    if (proximoMes > 12) {
      proximoMes = 1;
      anoFim = ano + 1;
    }
    const dataFim = `06/${String(proximoMes).padStart(2, '0')}/${anoFim}`;

    return { dataAssinatura, dataIni, dataFim };
  };

  const gerarTextoCompleto = () => {
    let textoFinal = "";
    
    // Gera para 11 meses
    for (let i = 0; i < 11; i++) {
      let mesAtual = i; // Começando de Janeiro (0)
      let anoAtual = anoInicio;
      
      const datas = gerarDadosParaMes(mesAtual, anoAtual);
      
      textoFinal += `\n================ COMPETÊNCIA: ${meses[mesAtual].toUpperCase()} / ${anoAtual} ================\n\n`;
      
      FUNCIONARIOS.forEach(f => {
        let recibo = TEMPLATE_BASE
          .replace("JOSE FERNANDO", f.nome)
          .replace("174,00(Cento e setenta e quatro reais)", `${f.valor}(${f.extenso})`)
          .replace("07/12/2025", f.especial ? `18/${String(mesAtual + 1).padStart(2, '0')}/${anoAtual}` : datas.dataIni)
          .replace("06/01/2026", datas.dataFim)
          .replace("30", f.qtd)
          .replace("MUNICIPAL", f.tipo)
          .replace("5,80", f.unit)
          .replace("174,00", f.valor)
          .replace("06 de DEZEMBRO de  2025", datas.dataAssinatura);
        
        textoFinal += recibo + "\n\n";
      });
    }
    return textoFinal;
  };

  const downloadTxt = () => {
    const element = document.createElement("a");
    const file = new Blob([gerarTextoCompleto()], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = "recibos_vale_transporte_2026.txt";
    document.body.appendChild(element);
    element.click();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 font-sans">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Automação de Recibos - Vinicius Portaria
        </h1>
        
        <p className="text-gray-600 mb-6">
          Esta ferramenta gera automaticamente os recibos para os 11 meses de 2026, 
          ajustando as datas de reembolso (07 a 06) e a data de assinatura (06).
        </p>

        <div className="flex items-center gap-4 mb-8">
          <label className="font-medium">Ano de Início:</label>
          <input 
            type="number" 
            value={anoInicio} 
            onChange={(e) => setAnoInicio(parseInt(e.target.value))}
            className="border rounded px-3 py-1 w-24"
          />
          <button 
            onClick={downloadTxt}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-bold transition"
          >
            Baixar todos os 11 meses (.txt)
          </button>
        </div>

        <div className="bg-gray-50 p-4 rounded border h-96 overflow-y-auto text-black font-mono text-xs whitespace-pre">
          {gerarTextoCompleto()}
        </div>
      </div>
    </div>
  );
}