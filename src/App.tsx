import { Sparkles } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center p-6">
      <div className="max-w-3xl w-full">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-12 border border-gray-100">
          <div className="flex items-center justify-center mb-8">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-3 rounded-full">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
          </div>

          <blockquote className="text-center">
            <p className="text-3xl md:text-4xl font-light text-gray-800 leading-relaxed mb-6">
              "成功不是终点，失败也不是终结，<br />
              <span className="font-medium bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                唯有勇气才是永恒
              </span>"
            </p>
            <footer className="text-gray-500 text-lg">
              — 温斯顿·丘吉尔
            </footer>
          </blockquote>

          <div className="mt-12 flex justify-center">
            <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
