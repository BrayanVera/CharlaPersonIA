const Mysql = require('../tools/mysql.tool');


class PersonModel {

  constructor() {
    this.mysql = new Mysql();
  }

  verifyConection() {
    let result = false;
    if (!this.mysql.isConnection()) {
      this.mysql.newConection();
      result = true;
    } else {
      result = true;
    }
    return result;
  }

  async savePerson(data) {
      let resultado = true;
      try {
          let person = {
              name: (data.name == undefined ? '' : data.name),
              age: (data.age == undefined ? 0 : data.age),
              email: (data.email == undefined ? '' : data.email),
              phone: (data.phone == undefined ? '' : data.phone),
              city: (data.city == undefined ? '' : data.city)
          }

          const sql = "INSERT INTO person (name, age, email, phone, city) " +
                     "VALUES ('" + person.name + "', " + person.age + ", '" + person.email + "', '" + person.phone + "', '" + person.city + "')";

          //revisar mejorar como ver errores consultas
          await this.mysql.select(sql);
      } catch (error) {
          resultado = false;
      }
      return resultado;
  }

  async getPerson() {

    let person = null;

    try {
      const sql = "SELECT * FROM person ;";
      person = await this.mysql.select(sql);
      person = person[0];
      // eslint-disable-next-line no-empty
    } catch (error) {
    }

    return person;
  }

}

module.exports = PersonModel







