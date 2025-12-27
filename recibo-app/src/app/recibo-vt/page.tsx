"use client";

import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import { Calendar, Download, FileText, Play } from 'lucide-react';

const MESES = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
];

const FUNCIONARIOS = [
  { nome: "JOSE FERNANDO", valor: "174,00", extenso: "Cento e setenta e quatro reais", qtd: "30", tipo: "MUNICIPAL", unit: "5,80" },
  { nome: "PAULO SERGIO", valor: "174,00", extenso: "Cento e setenta e quatro reais", qtd: "30", tipo: "MUNICIPAL", unit: "5,80" },
  { nome: "GILBERTO", valor: "174,00", extenso: "cento e setenta e quatro reais", qtd: "30", tipo: "Trolebus", unit: "5,80" },
  { nome: "ISMAEL BRITO DA SILVA", valor: "116,00", extenso: "cento e dezesseis reais", qtd: "20", tipo: "Trolebus", unit: "5,80", diaIni: "18" },
  { nome: "FERNANDO DELFINO", valor: "174,00", extenso: "cento e setenta e quatro reais", qtd: "30", tipo: "Trolebus", unit: "5,80" },
  { nome: "FRANCISCO GILVAN SILVA", valor: "174,00", extenso: "cento e setenta e quatro reais", qtd: "30", tipo: "Trolebus", unit: "5,80" },
  { nome: "ANDRE SALES DO PATROCINIO", valor: "174,00", extenso: "Cento e setenta e quatro reais", qtd: "30", tipo: "Trolebus", unit: "5,80" },
  { nome: "MARCELO DE MENEZES", valor: "174,00", extenso: "cento e setenta e quatro reais", qtd: "30", tipo: "Trolebus", unit: "5,80" },
  { nome: "FELIPE DA SILVA", valor: "58,00", extenso: "Cinquenta e oito reais", qtd: "10", tipo: "Trolebus", unit: "5,80", diaFim: "17" },
  { nome: "JOSIVALDO", valor: "174,00", extenso: "cento e setenta e quatro reais", qtd: "30", tipo: "Trolebus", unit: "5,80" },
  { nome: "NELCIDE", valor: "174,00", extenso: "cento e setenta e quatro reais", qtd: "30", tipo: "Trolebus", unit: "5,80" },
  { nome: "ELIAS", valor: "204,80", extenso: "duzentos e quatro reais e oitenta centavos", qtd: "32", tipo: "MUNICIPAL", unit: "6,40" },
  { nome: "RICARDO MENDONÇA SANTOS", valor: "387,00", extenso: "trezentos e oitenta e sete reais", itens: [{q:30, t:"Mun. SP", v:"5,30"}, {q:30, t:"Intermun.", v:"7,60"}] },
  // Novos funcionários adicionados
  { nome: "VALMIR DA CRUZ SOUZA", valor: "384,00", extenso: "trezentos e oitenta e quatro reais", itens: [
    { q: 30, t: "municipal SP", v: "6,40", total: "192,00" },
    { q: 30, t: "Intermunicipal", v: "6,40", total: "192,00" }
  ] },
  { nome: "RENATO LUIS FERRAZ PREVIATO", valor: "174,00", extenso: "cento e setenta e quatro reais", qtd: "30", tipo: "MUNICIPAL", unit: "5,80" },
  { nome: "EDMUNDO GUILHERME DE OLIVEIRA", valor: "174,00", extenso: "cento e setenta e quatro reais", qtd: "30", tipo: "Trolebus", unit: "5,80" },
  { nome: "JOSE IRENO DOS SANTOS", valor: "174,00", extenso: "cento e setenta e quatro reais", qtd: "30", tipo: "Trolebus", unit: "5,80" },
  { nome: "JOAQUIM CESAR MACHADO", valor: "387,00", extenso: "trezentos e oitenta e sete reais", itens: [
    { q: 30, t: "municipal SP", v: "5,30", total: "159,00" },
    { q: 30, t: "Intermunicipal", v: "7,60", total: "228,00" }
  ] },
  { nome: "LUIS CARLOS DE OLIVEIRA", valor: "174,00", extenso: "cento e setenta e quatro reais", qtd: "30", tipo: "Trolebus", unit: "5,80" },
];

export default function GeradorRecibos() {
  const [mesInicio, setMesInicio] = useState(0);
  const [mesFim, setMesFim] = useState(10);
  const [ano, setAno] = useState(2026);

  const gerarLogicaDatas = (mIndex:any, a:any) => {
    const dIni = String(mIndex + 1).padStart(2, '0');
    let mProx = mIndex + 2;
    let aProx = a;
    if (mProx > 12) { mProx = 1; aProx++; }
    const dFim = String(mProx).padStart(2, '0');
    return {
      periodoIni: `07/${dIni}/${a}`,
      periodoFim: `06/${dFim}/${aProx}`,
      assinatura: `06 de ${MESES[mIndex]} de ${a}`
    };
  };

  const gerarTextoBruto = () => {
    let output = "";
    for (let m = mesInicio; m <= mesFim; m++) {
      const datas = gerarLogicaDatas(m, ano);
      output += `--- COMPETÊNCIA: ${MESES[m].toUpperCase()} / ${ano} ---\n\n`;
      FUNCIONARIOS.forEach(f => {
        output += `RECIBO DE VALE-TRANSPORTE\n`;
        output += `Eu, ${f.nome}, recebi da VINICIUS PORTARIA, o valor de R$ ${f.valor} (${f.extenso}) em moeda corrente, referente ao reembolso do Vale Transporte do dia ${f.diaIni || '07'}/${String(m+1).padStart(2,'0')}/${ano} a ${f.diaFim ? f.diaFim + '/' + String(m+1).padStart(2,'0') + '/' + ano : datas.periodoFim}.\n`;
        output += `Quantidade: ${f.qtd || '30'} | Tipo: ${f.tipo || 'Misto'} | Valor Unit: ${f.unit || '-'} | Total: ${f.valor}\n`;
        output += `Diadema, ${datas.assinatura}\n`;
        output += `ASSINATURA: ______________________________________________________\n\n`;
      });
    }
    return output;
  };

  const exportarPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(10);
    let y = 20;
    for (let m = mesInicio; m <= mesFim; m++) {
      const datas = gerarLogicaDatas(m, ano);
      FUNCIONARIOS.forEach((f) => {
        if (y > 250) { doc.addPage(); y = 20; }
        doc.setFont("helvetica", "bold");
        doc.text("RECIBO DE VALE-TRANSPORTE", 105, y, { align: "center" });
        doc.setFont("helvetica", "normal");
        y += 10;
        const texto = `Eu, ${f.nome}, recebi da VINICIUS PORTARIA, o valor de R$ ${f.valor} (${f.extenso}) em moeda corrente, referente ao reembolso do Vale Transporte do dia ${f.diaIni || '07'}/${String(m+1).padStart(2,'0')}/${ano} a ${f.diaFim ? f.diaFim + '/' + String(m+1).padStart(2,'0') + '/' + ano : datas.periodoFim}. Estou ciente de que se fizer uso indevido do mesmo, poderei ser advertido(a) ou até suspenso.`;
        const splitTexto = doc.splitTextToSize(texto, 180);
        doc.text(splitTexto, 15, y);
        y += (splitTexto.length * 5) + 5;
        doc.text(`Qtd: ${f.qtd || '30'}  |  Tipo: ${f.tipo || 'Diversos'}  |  Unit: ${f.unit || '-'}  |  Total: R$ ${f.valor}`, 15, y);
        y += 10;
        doc.text(`Diadema, ${datas.assinatura}`, 15, y);
        y += 10;
        doc.text("ASSINATURA: __________________________________________________________________", 15, y);
        y += 15;
        doc.setDrawColor(200);
        doc.line(10, y, 200, y);
        y += 15;
      });
      if (m !== mesFim) { doc.addPage(); y = 20; }
    }
    doc.save(`Recibos_${MESES[mesInicio]}_a_${MESES[mesFim]}_${ano}.pdf`);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden border border-slate-200">
        <div className="bg-slate-900 p-6 text-white flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold flex items-center gap-2">
              <FileText className="text-blue-400" /> Sistema de Recibos VT
            </h1>
            <p className="text-slate-400 text-sm">Vinicius Portaria LTDA</p>
          </div>
          <Calendar className="opacity-20" size={48} />
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-100 border-b">
          <div>
            <label className="block text-sm font-semibold mb-2">Mês Inicial</label>
            <select value={mesInicio} onChange={e => setMesInicio(parseInt(e.target.value))} className="w-full p-2 rounded border">
              {MESES.map((m, i) => <option key={i} value={i}>{m}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Mês Final</label>
            <select value={mesFim} onChange={e => setMesFim(parseInt(e.target.value))} className="w-full p-2 rounded border">
              {MESES.map((m, i) => <option key={i} value={i}>{m}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Ano</label>
            <input type="number" value={ano} onChange={e => setAno(Number(e.target.value))} className="w-full p-2 rounded border" />
          </div>
        </div>
        <div className="p-6 flex flex-wrap gap-4 justify-center">
          <button onClick={exportarPDF} className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold transition">
            <Download size={20} /> Baixar em PDF
          </button>
        </div>
        <div className="p-6">
          <h3 className="font-bold mb-4 flex items-center gap-2 text-slate-500 uppercase text-xs tracking-widest">
            <Play size={14} /> Preview do Texto
          </h3>
          <div className="bg-slate-50 border rounded-lg p-4 h-[400px] overflow-y-auto font-mono text-[10px] whitespace-pre leading-relaxed shadow-inner">
            {gerarTextoBruto()}
          </div>
        </div>
      </div>
      <footer className="text-center mt-8 text-slate-400 text-xs">
        Desenvolvido para Gestão de Portaria &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}
