// // integração com o banco de dados

// export { getAllBruxos, getBruxosById, createBruxo, deleteBruxo, updateBruxo  };

// logica (filtros), tratativa de erros, e regras de negócio

import { parse } from "dotenv";
import * as Bruxos from "./../models/dados.js";

export const listarTodos = async (req, res) => {
  try {
    const bruxos = await dados.encontreTodos();

    if (!bruxos || bruxos.length === 0) {
      return res.status(404).json({
        status: 404,
        success: false,
        message: "Bruxo não REGISTRADO!",
        error: "BRUXO_NOT_FOUND",
        suggestions: [
          "Verifique a grafia do nome do bruxo",
          "Verifique se o bruxo está registrado",
        ],
      });
    }

    res.status(200).json({
      status: 200,
      success: true,
      message: "Bruxos encontrados com sucesso!",
      bruxos: bruxos,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      success: false,
      message: "Erro ao buscar os bruxos!",
      error: "BRUXO_NOT_FOUND",
      suggestions: [
        "Verifique a grafia do nome do bruxo",
        "Verifique se o bruxo está registrado",
      ],
    });
  }
};

export const listarUm = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const bruxo = await dados.encontreUm(id);

    if (!bruxo) {
      return res.status(404).json({
        status: 404,
        success: false,
        message: "Bruxo não REGISTRADO!",
        error: "BRUXO_NOT_FOUND",
        suggestions: [
          "Verifique a grafia do nome do bruxo",
          "Verifique se o bruxo está registrado",
        ],
      });
    }

    res.status(200).json({
      status: 200,
      success: true,
      message: "Bruxo encontrado com sucesso!",
      bruxo: bruxo,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      success: false,
      message: "Erro ao buscar o bruxo!",
      error: "BRUXO_NOT_FOUND",
      suggestions: [
        "Verifique a grafia do nome do bruxo",
        "Verifique se o bruxo está registrado",
      ],
    });
  }
};