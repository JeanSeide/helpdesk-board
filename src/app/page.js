import Board from './components/Board';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-7xl p-6 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-extrabold mb-6 text-gray-900 border-b pb-2">
        Helpdesk Ticket Board
      </h1>
      <Board />
    </main>
  );
}