/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema
    // Criar tabela de customers
    .createTable('customer', function(table) {
      table.increments('id').primary();
      table.string('name');
      table.string('email');
      table.string('cpf');
      table.timestamp('dt_created').defaultTo(knex.fn.now());
      table.boolean('fl_status').defaultTo(true);
      
      // Índices
      table.index('id');
      table.index('cpf');
      table.index(['name', 'email']);
      
      // Constraint unique
      table.unique('id');
    })
    
    // Criar tabela de users
    .createTable('users', function(table) {
      table.increments('id').primary();
      table.string('name');
      table.string('email');
      table.string('password');
      table.timestamp('dt_created').defaultTo(knex.fn.now());
      table.boolean('fl_status').defaultTo(true);
      
      // Constraint unique
      table.unique('id');
    })
    
    // Criar tabela de category
    .createTable('category', function(table) {
      table.increments('id').primary();
      table.string('name');
      table.timestamp('dt_created').defaultTo(knex.fn.now());
      table.boolean('fl_status').defaultTo(true);
      
      // Constraint unique
      table.unique('id');
    })
    
    // Criar tabela de order_status
    .createTable('order_status', function(table) {
      table.integer('id').primary();
      table.string('name');
      
      // Constraint unique
      table.unique('id');
    })
    
    // Inserir dados essenciais após criar as tabelas
    .then(function() {
      // Inserir usuário admin
      return knex('users').insert({
        name: 'admin',
        email: 'admin@email.com',
        password: '123456',
        fl_status: true
      }).onConflict().ignore();
    })
    .then(function() {
      // Inserir status de pedidos
      return knex('order_status').insert([
        { id: 1, name: 'Registrado' },
        { id: 2, name: 'Pago' },
        { id: 3, name: 'Recebido' },
        { id: 4, name: 'Em Preparação' },
        { id: 5, name: 'Pronto' },
        { id: 6, name: 'Finalizado' },
        { id: 7, name: 'Cancelado' }
      ]).onConflict('id').ignore();
    })
    .then(function() {
      // Inserir categorias
      return knex('category').insert([
        { name: 'Lanche', fl_status: true },
        { name: 'Acompanhamento', fl_status: true },
        { name: 'Bebida', fl_status: true },
        { name: 'Sobremesa', fl_status: true }
      ]).onConflict().ignore();
    });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema
    .dropTableIfExists('order_status')
    .dropTableIfExists('category')
    .dropTableIfExists('users')
    .dropTableIfExists('customer');
};