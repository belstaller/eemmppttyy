import { container } from '@/infrastructure/container';

export default async function Page() {
  const task = await container.createTaskUseCase.execute({
    title: 'First task',
  });

  return (
    <main style={{ fontFamily: 'system-ui', padding: '2rem' }}>
      <h1>testing boilerplate creation no errors</h1>
      <p>Next.js + React + TypeScript with Clean Architecture.</p>
      <section>
        <h2>Example task</h2>
        <pre>{JSON.stringify(task, null, 2)}</pre>
      </section>
    </main>
  );
}
