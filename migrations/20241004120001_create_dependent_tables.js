/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema
    // Criar tabela de product (com foreign key para category)
    .createTable('product', function(table) {
      table.increments('id').primary();
      table.integer('category_id').notNullable();
      table.string('name');
      table.decimal('price', 10, 2);
      table.timestamp('dt_created').defaultTo(knex.fn.now());
      table.boolean('fl_status').defaultTo(true);
      
      // Foreign key
      table.foreign('category_id').references('id').inTable('category');
      
      // Constraint unique
      table.unique('id');
    })
    
    // Criar tabela de order (com foreign key para customer)
    .createTable('order', function(table) {
      table.increments('id').primary();
      table.integer('customer_id').notNullable();
      table.timestamp('dt_created').defaultTo(knex.fn.now());
      table.integer('fl_status').notNullable();
      table.string('place_number');
      
      // Foreign key
      table.foreign('customer_id').references('id').inTable('customer');
      
      // Índices
      table.index('customer_id');
      table.index('fl_status');
      
      // Constraint unique
      table.unique('id');
    })
    
    // Criar tabela de order_product (com foreign keys para order e product)
    .createTable('order_product', function(table) {
      table.integer('order_id').notNullable();
      table.integer('product_id').notNullable();
      table.integer('quantity').notNullable();
      table.boolean('fl_status').defaultTo(true);
      table.timestamp('dt_created').defaultTo(knex.fn.now());
      
      // Foreign keys
      table.foreign('order_id').references('id').inTable('order');
      table.foreign('product_id').references('id').inTable('product');
      
      // Primary key composta
      table.primary(['order_id', 'product_id']);
    })
    
    // Criar tabela de order_payments (com foreign key para order)
    .createTable('order_payments', function(table) {
      table.increments('id').primary();
      table.integer('order_id').notNullable();
      table.integer('fl_status');
      table.text('payment_data');
      
      // Foreign key
      table.foreign('order_id').references('id').inTable('order');
      
      // Constraint unique
      table.unique('id');
    })
    
    // Inserir produtos básicos após criar a tabela de products
    .then(function() {
      return knex('product').insert([
        // Lanches (category_id: 1)
        { category_id: 1, name: 'Hamburguer', price: 15.90, fl_status: true },
        { category_id: 1, name: 'Cheeseburger', price: 17.90, fl_status: true },
        { category_id: 1, name: 'Big Burger', price: 22.90, fl_status: true },
        { category_id: 1, name: 'Pastel', price: 8.50, fl_status: true },
        
        // Acompanhamentos (category_id: 2)
        { category_id: 2, name: 'Batata Frita', price: 12.90, fl_status: true },
        { category_id: 2, name: 'Onion Rings', price: 14.90, fl_status: true },
        { category_id: 2, name: 'Nuggets', price: 16.90, fl_status: true },
        
        // Bebidas (category_id: 3)
        { category_id: 3, name: 'Coca Cola', price: 6.50, fl_status: true },
        { category_id: 3, name: 'Guaraná', price: 6.50, fl_status: true },
        { category_id: 3, name: 'Suco de Laranja', price: 8.90, fl_status: true },
        { category_id: 3, name: 'Água', price: 4.50, fl_status: true },
        
        // Sobremesas (category_id: 4)
        { category_id: 4, name: 'Sorvete', price: 9.90, fl_status: true },
        { category_id: 4, name: 'Pudim', price: 8.90, fl_status: true },
        { category_id: 4, name: 'Torta de Chocolate', price: 12.90, fl_status: true }
      ]).onConflict().ignore();
    });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema
    .dropTableIfExists('order_payments')
    .dropTableIfExists('order_product')
    .dropTableIfExists('order')
    .dropTableIfExists('product');
};