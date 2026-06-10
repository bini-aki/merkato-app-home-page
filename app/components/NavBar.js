import Link from 'next/link';

export default function NavBar() {
    return (
        <nav className="navbar">
            <Link href="#home" className="logo">
                Biniam
            </Link>
            <ul>
                <li><Link href="#home">Home</Link></li>
                <li><Link href="#about">About</Link></li>
                <li><Link href="#skills">Skills</Link></li>
                <li><Link href="#projects">Projects</Link></li>
                <li><Link href="#contact">Contact</Link></li>
            </ul>
        </nav>
    );
}