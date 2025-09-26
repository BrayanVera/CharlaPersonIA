const boom = require('@hapi/boom');
const express = require('express');
const Person = require('../services/person.service');

const person = new Person();

const router = express.Router();

router.get('/ping', (req, res) => {
  res.json("pong");
});

router.post('/', async (req, res, next) => {
  setTimeout(async function () {
    try {
      // ahora los datos vienen en el body, no en query

      const personRespon = await person.save(req.ip, req.body);
      if (personRespon != null) {
        res.json({ status: "Ok" });
      } else {
        throw boom.notFound("Error Almacenar");
      }

    } catch (error) {
      next(error);
    }
  }, 100);
});

router.get('/', async (req, res, next) => {
    setTimeout(async function () {
        try {
            const personRespon = await person.get();
            if (personRespon != null) {
                res.json(personRespon );
            } else {
                throw boom.notFound("No se encontraron registros");
            }
        } catch (error) {
            next(error);
        }
    }, 100);
});


module.exports = router
