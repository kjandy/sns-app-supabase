import { Header } from '@/components/Header';
import { MobileNav } from '@/components/MobileNav';

export const ClientLayout = ({ children }) => {
  return (
    <>
      <Header />
      <div className="pb-16 md:pb-0">{children}</div>
      <MobileNav />
    </>
  );
};
