const Home = () => {
  return (
    <section className="flex flex-col items-center text-center">
      <img
        src="/dev.jpg"
        alt="Developer"
        className="w-40 h-40 rounded-full shadow mb-4"
      />
      <h1 className="text-4xl font-bold text-blue-700 mb-2">Hi, I'm Shahzaib </h1>
      <p className="text-lg text-gray-600 max-w-xl">
        I'm a passionate web developer focused on building modern and responsive web apps with Next.js and Tailwind CSS.
      </p>
    </section>
  );
};

export default Home;
