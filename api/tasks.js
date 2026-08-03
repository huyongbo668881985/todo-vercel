import { kv } from '@vercel/kv';

export default async function handler(req, res) {
  // 简单密钥校验：在 Vercel 项目设置里配置环境变量 TODO_TOKEN，
  // 前端第一次打开时会弹窗要求输入这个值，之后自动记住。
  const requiredToken = process.env.TODO_TOKEN;
  if (requiredToken) {
    const provided = req.headers['x-todo-token'];
    if (provided !== requiredToken) {
      res.status(401).json({ error: 'unauthorized' });
      return;
    }
  }

  if (req.method === 'GET') {
    const tasks = (await kv.get('tasks')) || [];
    res.status(200).json({ tasks });
    return;
  }

  if (req.method === 'PUT') {
    const body = req.body || {};
    const tasks = body.tasks;
    if (!Array.isArray(tasks)) {
      res.status(400).json({ error: 'tasks must be an array' });
      return;
    }
    await kv.set('tasks', tasks);
    res.status(200).json({ ok: true, count: tasks.length });
    return;
  }

  res.status(405).json({ error: 'method not allowed' });
}
