const db = require('../config/db');

class Product {
  static async findAll({ keyword = '', category = '', minPrice = 0, maxPrice = 999999, limit = 10, offset = 0 }) {
    let query = `
      SELECT p.*, c.name as category_name 
      FROM products p 
      LEFT JOIN categories c ON p.category_id = c.id 
      WHERE p.name LIKE ? AND p.price BETWEEN ? AND ?
    `;
    const params = [`%${keyword}%`, minPrice, maxPrice];

    if (category) {
      query += ` AND c.name = ?`;
      params.push(category);
    }

    query += ` ORDER BY p.created_at DESC LIMIT ? OFFSET ?`;
    params.push(parseInt(limit), parseInt(offset));

    const [rows] = await db.query(query, params);
    
    // Count total rows for pagination
    let countQuery = `
      SELECT COUNT(*) as total 
      FROM products p 
      LEFT JOIN categories c ON p.category_id = c.id 
      WHERE p.name LIKE ? AND p.price BETWEEN ? AND ?
    `;
    const countParams = [`%${keyword}%`, minPrice, maxPrice];
    
    if (category) {
      countQuery += ` AND c.name = ?`;
      countParams.push(category);
    }
    const [countRows] = await db.query(countQuery, countParams);

    return { products: rows, total: countRows[0].total };
  }

  static async findById(id) {
    const [rows] = await db.query('SELECT p.*, c.name as category_name FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE p.id = ?', [id]);
    return rows[0];
  }

  static async create(data) {
    const { name, description, price, stock, category_id, image_url } = data;
    const [result] = await db.query(
      'INSERT INTO products (name, description, price, stock, category_id, image_url) VALUES (?, ?, ?, ?, ?, ?)',
      [name, description, price, stock, category_id, image_url]
    );
    return result.insertId;
  }

  static async update(id, data) {
    const { name, description, price, stock, category_id, image_url } = data;
    const [result] = await db.query(
      'UPDATE products SET name = ?, description = ?, price = ?, stock = ?, category_id = ?, image_url = ? WHERE id = ?',
      [name, description, price, stock, category_id, image_url, id]
    );
    return result.affectedRows;
  }

  static async delete(id) {
    const [result] = await db.query('DELETE FROM products WHERE id = ?', [id]);
    return result.affectedRows;
  }
}

module.exports = Product;
