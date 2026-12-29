import './globals.css';
import Shell from './components/Shell';
import ScrollEffects from './components/ScrollEffects';
export const metadata={title:{default:'DDARICHE Design Studio | Tile & Stone Shop Drawings',template:'%s | DDARICHE Design Studio'},description:'Specialist tile and stone shop drawings, technical detailing and coordinated project documentation.'};
export default function RootLayout({children}){return <html lang="en"><body><div className="scroll-progress" aria-hidden="true"/><Shell><ScrollEffects>{children}</ScrollEffects></Shell></body></html>}
