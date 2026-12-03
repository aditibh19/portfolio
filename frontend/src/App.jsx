import Profile from './components/sections/Profile';
import Nav from './components/layout/Nav';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Contact from './components/sections/Contact';
export default function App(){
 return <div className="bg-background text-foreground min-h-screen"><a className="skip" href="#projects">Skip to projects</a><Nav/><main><Hero/><Profile/><Skills/><Projects/><About/></main><Contact/></div>;
}
