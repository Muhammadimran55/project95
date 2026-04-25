const Projects = () => {
  return (
    <section>
      <h2 className="text-3xl font-bold text-blue-700 mb-6">My Projects</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <li className="p-4 bg-white shadow rounded hover:shadow-md transition">
          <h3 className="text-xl font-semibold text-blue-600">Portfolio Site</h3>
          <p className="text-gray-700">Built with Next.js 15 and Tailwind CSS.</p>
        </li>
        <li className="p-4 bg-white shadow rounded hover:shadow-md transition">
          <h3 className="text-xl font-semibold text-blue-600">Todo App</h3>
          <p className="text-gray-700">Minimal todo app using TypeScript.</p>
        </li>
        <li className="p-4 bg-white shadow rounded hover:shadow-md transition">
          <h3 className="text-xl font-semibold text-blue-600">Blog CMS</h3>
          <p className="text-gray-700">Markdown-based blogging platform.</p>
        </li>
      </ul>
    </section>
  );
};

export default Projects;
