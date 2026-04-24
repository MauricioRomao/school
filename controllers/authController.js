// controllers/authController.js
import { Aluno } from "../models/Aluno.js"; 
import { User } from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Chave temporária para teste (substitui o process.env.JWT_SECRET)
const JWT_TEST_SECRET = "chave_de_teste_123";

export const register = async (req, res) => {
  try {
    const { nome, email, senha, role } = req.body;
    const senhaHash = await bcrypt.hash(senha, 10);
    const user = await User.create({ nome, email, senha: senhaHash, role });
    res.status(201).json(user);
  } catch (error) {
    console.error("Erro no registro:", error);
    res.status(500).json({ message: "Erro ao registrar usuário" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, senha } = req.body;

    // 1. Condição Especial: Super Admin
    if (email === "admin@gmail.com" && senha === "admin") {
      const token = jwt.sign(
        { id: 0, role: "superadmin" }, 
        JWT_TEST_SECRET, // Usando a chave de teste
        { expiresIn: "1h" }
      );
      
      return res.json({ 
        nome: "Super Administrador", 
        role: "superadmin", 
        token,
        redirectTo: "/admin" 
      });
    }

    // 2. Tentar encontrar primeiro em Usuários
    let user = await User.findOne({ where: { email } });
    let isAluno = false;

    // 3. Se não encontrar em User, procura em Aluno
    if (!user) {
      user = await Aluno.findOne({ where: { email } });
      isAluno = true;
    }

    if (!user) return res.status(404).json({ message: "Usuário não encontrado" });

    // 4. Validar senha
    const valido = await bcrypt.compare(senha, user.senha);
    if (!valido) return res.status(401).json({ message: "Senha incorreta" });

    const role = isAluno ? "aluno" : (user.role || "funcionario");

    const token = jwt.sign(
      { id: user.id, role: role },
      JWT_TEST_SECRET, // Usando a chave de teste
      { expiresIn: "1h" }
    );

    res.json({ 
      nome: isAluno ? user.nomeCompleto : user.nome, 
      role: role, 
      token,
      redirectTo: isAluno ? "/estudante" : "/dashboard" // Ajustado para /dashboard se for staff
    });

  } catch (error) {
    console.error("Erro no login:", error);
    res.status(500).json({ message: "Erro ao fazer login" });
  }
};
