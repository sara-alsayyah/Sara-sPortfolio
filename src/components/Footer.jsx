export default function Footer() {
  return (
    <footer className="bg-[#0b0f19] text-gray-300 py-6 mt-12 border-t border-white/10 text-center">
      <p>
        &copy; {new Date().getFullYear()} Sara Alsayyah. All rights reserved.
      </p>
      <a
        href="https://github.com/sara-alsayyah"
        target="_blank"
        className="text-indigo-400 hover:underline"
      >
        GitHub
      </a>
    </footer>
  );
}
