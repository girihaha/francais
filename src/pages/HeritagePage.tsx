import Navbar from '../components/Navbar';
import HeritageSection from '../components/HeritageSection';

interface HeritagePageProps {
  onNavigate: (page: string) => void;
}

export default function HeritagePage({ onNavigate }: HeritagePageProps) {
  return (
    <div className="bg-[#f5f1e8]">
      <Navbar currentPage="heritage" onNavigate={onNavigate} />
      <HeritageSection />
    </div>
  );
}
