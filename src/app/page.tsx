export default function Home() {
  return (
    <main className="min-h-screen bg-[#08090A] text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">GRAND GIVEAWAY</h1>
          <p className="text-gray-400">50 призовых мест | Призы от 10 сервисов</p>
          <button className="mt-6 bg-[#A3FF12] text-black font-bold py-3 px-8 rounded-lg hover:bg-[#8DDF10] transition-colors">
            Участвовать
          </button>
        </div>

        {/* Prize Pool */}
        <div className="bg-[#D97706] p-6 rounded-2xl mb-8">
          <h2 className="text-xl font-semibold mb-2">Призовой фонд</h2>
          <p className="text-3xl font-bold">Денежные награды</p>
        </div>

        {/* List */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold mb-4">Главные призы</h3>
          <div className="space-y-2">
            <p>1 место — $1000</p>
            <p>2 место — $500</p>
            <p>3 место — $250</p>
          </div>
        </div>
      </div>
    </main>
  );
}