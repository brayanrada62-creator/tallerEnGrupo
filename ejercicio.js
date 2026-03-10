/*
Brayan Fernando Toro Rada
Andres Felipe Moncada
*/

let colegio = {
  nombre: "INEM",
  direccion: "Tranv 9 # 1-13",

  estudiantes: [

    {
      nombre: "Brayan",
      edad: 19,
      materias: [
        {
          nombreProf: "Alexandra",
          materia: "Sistemas",
          notas: [4.0, 4.5, 5.0]
        },
        {
          nombreProf: "Fabian",
          materia: "Matematicas",
          notas: [4.0, 3.6, 4.8]
        }
      ]
    },

    {
      nombre: "Andres",
      edad: 25,
      materias: [
        {
          nombreProf: "Alexandra",
          materia: "Sistemas",
          notas: [4.5, 4.5, 4.0]
        },
        {
          nombreProf: "Fabian",
          materia: "Matematicas",
          notas: [4.0, 4.5, 4.8]
        }
      ]
    },

    {
      nombre: "Jhajaia",
      edad: 25,
      materias: [
        {
          nombreProf: "Alexandra",
          materia: "Sistemas",
          notas: [4.5, 4.5, 4.6]
        },
        {
          nombreProf: "Fabian",
          materia: "Matematicas",
          notas: [4.0, 4.5, 4.7]
        }
      ]
    }

  ]
};

colegio.estudiantes.forEach(estudiante => {

  console.log(`Estudiante: ${estudiante.nombre}`);

  estudiante.materias.forEach(materia => {

    let suma = 0;

    materia.notas.forEach(nota => {
      suma += nota;
    });

    let promedio = suma / materia.notas.length;

    console.log(
      `Materia: ${materia.materia},
      Profesor: ${materia.nombreProf},
      Promedio: ${promedio.toFixed(2)}`//toFixed muestra dos decimales
    );

  });

});
