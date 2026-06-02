import mysql from 'mysql2/promise'; // Permite usar async/await [cite: 835]

const pool = mysql.createPool({
  host: 'localhost',
  port: 3306, // Porta padrão do MySQL [cite: 715]
  user: 'root', // Usuário padrão do XAMPP/WAMP [cite: 822]
  password: '', // Insira a senha aqui se houver [cite: 824]
  database: 'dsw_crud', // Nome do banco que criamos [cite: 825]
  waitForConnections: true,
  connectionLimit: 10,
});

export default pool; // Exporta a conexão para os controllers usarem [cite: 831]