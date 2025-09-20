import { Router } from 'express';
import { getAuthentication } from '../utils/jwt.js';

import * as salaRepo from '../repository/salaRepository.js';

const endpoints = Router();
const autenticador = getAuthentication();


endpoints.post('/sala/inserir', autenticador, async (req, resp) => {
    let registros = req.body

    let id = await salaRepo.inserirSala(registros.nome, registros.usuarioId)

    resp.send({NovoID: id})

});

endpoints.get('/sala/listar/:Id', autenticador, async(req, resp) => {
    let id = req.params.Id

    let registros = await salaRepo.buscarSalaPorId(id)

    resp.send(registros)
})


export default endpoints;