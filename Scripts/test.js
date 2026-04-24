import { sequelize } from "../config/db.js";
import { ItemVenda } from "../models/ItemVenda.js";

async function run() {
  try {
    await sequelize.sync();

    const deleted = await ItemVenda.destroy({
      where: {}, // sem filtro = apaga tudo
    });

    console.log(`🧨 ${deleted} vendas removidos com sucesso!`);

  } catch (error) {
    console.error("Erro ao limpar tabela:", error);
  } finally {
    await sequelize.close();
  }
}

run();