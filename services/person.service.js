
const PersonModel = require('../models/persons.model');
const personModel = new PersonModel();

class Person {

  save(ip, data) {

    // eslint-disable-next-line no-async-promise-executor
    return new Promise(async (resolve, reject) => {

      if (personModel.verifyConection()) {
        let person = await personModel.savePerson(data);
        if (person == true) {
            resolve(data);
        } else {
          resolve(null);
        }
      }
    });
  }

  get() {
    return new Promise(async (resolve, reject) => {
        if (personModel.verifyConection()) {
            let person = await personModel.getPerson();
            if (person != null) {
                resolve(person);
            } else {
                resolve(null);
            }
        }
    });
}


}

module.exports = Person;
