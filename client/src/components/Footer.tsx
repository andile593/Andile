export default function Footer() {
  return (
    <footer className="bg-black px-6 py-8 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm md:flex-row">
        <p>&copy; {new Date().getFullYear()} Andile Mhlanga</p>
        <div className="flex gap-6">
          <a href="https://github.com/andile593" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/andile-mhlanga20/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
