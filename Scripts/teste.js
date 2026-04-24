import { sequelize } from "../config/db.js";
import { User } from "../models/User.js";

async function run() {
  try {
    await sequelize.sync();

    const [updated] = await User.update(
      { role: "admin" },
      { where: { id: 3 } }
    );

    if (updated === 0) {
      console.log("❌ Usuário não encontrado!");
    } else {
      console.log("✅ Usuário agora é admin!");
    }

  } catch (error) {
    console.error("Erro:", error);
  } finally {
    await sequelize.close();
  }
}

run();