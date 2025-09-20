import { connection } from './connection.js';


export async function inserirSala(nome, usuarioId) {
    const comando = `
    insert into sala
    values (?,?) `
           

  const [registros] = await connection.query(comando, [nome, usuarioId]);
  return registros.insertId;
}


export async function buscarSalaPorId(salaId) {
   const comando = `
   select id , nome from sala
   where id = ?` 

   const [registros] = await connection.query(comando, [salaId]);
   return registros;
}

