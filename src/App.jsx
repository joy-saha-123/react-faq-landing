import Home from './components/Home';
import FAQ from './components/faq';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between">
      <main>
        <Home />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}