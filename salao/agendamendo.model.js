// agendamento.model.js

import { createConnection } from './database.js';

// Criar tabela de agendamentos
export async function criarTabelaAgendamento() {
  const db = await createConnection();
  await db.exec(`CREATE TABLE IF NOT EXISTS agendamentos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente_id INTEGER NOT NULL,
    servico_id INTEGER NOT NULL,
    data TEXT NOT NULL,
    hora TEXT NOT NULL,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id),
    FOREIGN KEY (servico_id) REFERENCES servicos(id)
  );`);
}

// Inserir novo agendamento
export async function inserirAgendamento(cliente_id, servico_id, data, hora) {
  const db = await createConnection();
  await db.run(
    "INSERT INTO agendamentos (cliente_id, servico_id, data, hora) VALUES (?, ?, ?, ?)",
    [cliente_id, servico_id, data, hora]
  );
}

// Listar todos os agendamentos com nome do cliente e nome do serviço
export async function listarAgendamentos() {
  const db = await createConnection();
  return db.all(`
    SELECT a.id, c.nome AS cliente, s.nome AS servico, a.data, a.hora
    FROM agendamentos a
    JOIN clientes c ON a.cliente_id = c.id
    JOIN servicos s ON a.servico_id = s.id
  `);
}

// Atualizar agendamento
export async function atualizarAgendamento(id, cliente_id, servico_id, data, hora) {
  const db = await createConnection();
  await db.run(
    `UPDATE agendamentos 
     SET cliente_id = ?, servico_id = ?, data = ?, hora = ? 
     WHERE id = ?`,
    [cliente_id, servico_id, data, hora, id]
  );
}

// Deletar agendamento
export async function deletarAgendamento(id) {
  const db = await createConnection();
  await db.run("DELETE FROM agendamentos WHERE id = ?", [id]);
}