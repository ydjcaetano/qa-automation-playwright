const { test, expect } = require('@playwright/test');

test('Deve validar a criação de um post via API', async ({ request }) => {
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: {
      title: 'Teste QA Profissional',
      body: 'Aprendendo integração',
      userId: 1,
    }
  });

  // Valida o Status Code 201 (Created)
  expect(response.status()).toBe(201);

  const body = await response.json();
  // Valida se o ID foi gerado
  expect(body).toHaveProperty('id');
  // Valida o conteúdo
  expect(body.title).toBe('Teste QA Profissional');
});