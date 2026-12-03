import { asset } from '../data/gcbnData';

export function Logo({ className = 'h-12 w-auto' }: { className?: string }) {
  return <img src={asset('src/assets/images/logo.jpeg')} alt="GCBN logo" className={className} />;
}
