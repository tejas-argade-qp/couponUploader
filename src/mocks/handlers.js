import { http, HttpResponse } from 'msw';

export const handlers = [
  http.post('https://api.example.com/upload', async ({ request }) => {
    const coupons = await request.json();
    console.log('[MSW] Uploaded coupons:', coupons);
    return HttpResponse.json({ message: 'Coupons uploaded successfully!' }, { status: 200 });
  }),
];
