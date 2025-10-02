import { IConsole } from "@client/client";
import { ProgramModel } from "../app/models/programModel";

const defaultPrograms = [
  {
    name: "Ingeniería de Software",
    description: "Diseño y desarrollo de aplicaciones y sistemas digitales",
  },
  {
    name: "Administración de Empresas",
    description: "Gestión de recursos y dirección de organizaciones.",
  },
  {
    name: "Psicología",
    description: "Estudio del comportamiento humano y los procesos mentales.",
  },
  {
    name: "Marketing Digital",
    description:
      "Estrategias de promoción y publicidad en plataformas digitales.",
  },
  {
    name: "Ciencias de la Computación",
    description: "Fundamentos teóricos y prácticos de la informática.",
  },
  {
    name: "Diseño Gráfico",
    description: "Creación de contenido visual para comunicar mensajes.",
  },
  {
    name: "Contabilidad",
    description: "Registro y análisis de las transacciones financieras.",
  },
  { name: "Derecho", description: "Estudio de las leyes y el sistema legal." },
  {
    name: "Medicina",
    description: "Cuidado de la salud y tratamiento de enfermedades.",
  },
  {
    name: "Arquitectura",
    description: "Diseño y planificación de espacios físicos y estructuras.",
  },
];

export const run = async (_params, console: IConsole) => {
  try {
    const count = await ProgramModel.countDocuments();
    if (count === 0) {
      await ProgramModel.insertMany(defaultPrograms);
      console.log("✅ Programas por defecto insertados");
    } else {
      console.log("ℹ️ Ya existen programas en la base de datos");
    }
  } catch (error) {
    console.log("error", error);
    return false;
  }
  return true;
};
