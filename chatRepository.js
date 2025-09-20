import { connection } from './connection.js';


export async function inserirMensagem(usuarioId, salaId, mensagem) {
    const comando =  `
    insert into chat
    values (?,?,?, NOW()) `

    const [registros] = await connection.query(comando, [usuarioId, salaId, mensagem]);
    return registros.insertId;
}


export async function listarMensagensPorSala(salaId) {
        const comando =  `
            select mensagem from chat
        where sala_id = ?`

    const [registros] = await connection.query(comando, [salaId]);
    return registros;
}