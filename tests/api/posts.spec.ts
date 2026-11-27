import { test, expect } from '@playwright/test';

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

test.use({ baseURL: 'https://jsonplaceholder.typicode.com' });

test.describe('API /posts', () => {
  test('GET /posts/1 mengembalikan status 200 dan data yang sesuai', async ({ request }) => {
    const response = await request.get('/posts/1');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const post: Post = await response.json();
    expect(post.id).toBe(1);
    expect(post.userId).toBe(1);
    expect(post.title).toBe(
      'sunt aut facere repellat provident occaecati excepturi optio reprehenderit'
    );
    expect(post.body.length).toBeGreaterThan(0);
  });

  test('POST /posts berhasil membuat data baru dengan status 201', async ({ request }) => {
    const newPost = {
      title: 'Judul dari automated test',
      body: 'Isi post yang dibuat oleh Playwright',
      userId: 1,
    };

    const response = await request.post('/posts', { data: newPost });

    expect(response.status()).toBe(201);

    const created: Post = await response.json();
    expect(created).toMatchObject(newPost);
    expect(typeof created.id).toBe('number');
  });

  test('GET /posts/9999 mengembalikan status 404', async ({ request }) => {
    const response = await request.get('/posts/9999');

    expect(response.status()).toBe(404);
    expect(response.ok()).toBeFalsy();
    expect(await response.json()).toEqual({});
  });
});