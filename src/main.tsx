import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import Home from './pages/Home';
import CaseStudy from './pages/CaseStudy';

const root = document.getElementById('root')!;
const slug = root.dataset.project;

createRoot(root).render(<StrictMode>{slug ? <CaseStudy slug={slug} /> : <Home />}</StrictMode>);
