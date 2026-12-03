import { asset } from '../data/gcbnData';

export function Logo({ className = 'h-10 w-auto' }: { className?: string }) {
  return <img src={asset('src/assets/images/GCBN-removebg-preview.png
')} alt="GCBN logo" className={className} />;
}
