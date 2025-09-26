const mysql = require('mysql2/promise');

class Mysql {

  constructor() {
    this.conection = null;
  }

  newConection() {
    this.conection = mysql.createPool({
      host: 'localhost',
      user: 'person',
      password: '3e#^>(rR',
      database: 'person'
    });
  }

  //Este metodo no se si esta bien
  isConnection() {
    let respuesta = true;

    if (this.conection == null) {
      respuesta = false;
    }

    return respuesta;
  }

async select(sql) {
    let result = null;
    try {
        result = await this.conection.query(sql);
        return result;
    } catch (err) {
        console.error('Error en la consulta:', err);
        return null;
    }
}

}

module.exports = Mysql
