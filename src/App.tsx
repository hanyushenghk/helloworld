import { Sparkles, ChevronRight, MapPin } from 'lucide-react';
import { useState, useEffect } from 'react';

function HomePage({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center p-6 relative">
      <button
        onClick={onNavigate}
        className="absolute top-6 right-6 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all hover:shadow-lg"
      >
        时间查看
        <ChevronRight className="w-5 h-5" />
      </button>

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

function TimePage({ onNavigate }: { onNavigate: () => void }) {
  const [time, setTime] = useState({
    nyc: '00:00:00',
    hk: '00:00:00'
  });

  useEffect(() => {
    const updateTime = () => {
      const nycTime = new Date().toLocaleString('en-US', {
        timeZone: 'America/New_York',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });

      const hkTime = new Date().toLocaleString('zh-HK', {
        timeZone: 'Asia/Hong_Kong',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });

      setTime({ nyc: nycTime, hk: hkTime });
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center p-6 relative">
      <button
        onClick={onNavigate}
        className="absolute top-6 left-6 bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-lg font-medium transition-all"
      >
        ← 返回
      </button>

      <div className="max-w-2xl w-full">
        <h1 className="text-center text-4xl font-light text-gray-800 mb-16">世界时间</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-gray-100">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-gradient-to-r from-red-500 to-orange-500 p-3 rounded-full">
                <MapPin className="w-6 h-6 text-white" />
              </div>
            </div>
            <h2 className="text-2xl font-light text-gray-800 text-center mb-4">纽约</h2>
            <div className="text-4xl font-mono font-light text-center text-red-600 tracking-wider">
              {time.nyc}
            </div>
            <p className="text-center text-gray-500 text-sm mt-4">EDT (东部日光时间)</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-gray-100">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-gradient-to-r from-amber-500 to-yellow-500 p-3 rounded-full">
                <MapPin className="w-6 h-6 text-white" />
              </div>
            </div>
            <h2 className="text-2xl font-light text-gray-800 text-center mb-4">香港</h2>
            <div className="text-4xl font-mono font-light text-center text-amber-600 tracking-wider">
              {time.hk}
            </div>
            <p className="text-center text-gray-500 text-sm mt-4">HKT (香港时间)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [page, setPage] = useState('home');

  return (
    <>
      {page === 'home' ? (
        <HomePage onNavigate={() => setPage('time')} />
      ) : (
        <TimePage onNavigate={() => setPage('home')} />
      )}
    </>
  );
}

export default App;
