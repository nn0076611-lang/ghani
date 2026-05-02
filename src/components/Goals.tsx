import Image from "next/image";

export default function Goals() {
  return (
    <section className="p-10 grid md:grid-cols-2 gap-6">
      
      <div className="bg-white shadow rounded overflow-hidden">
        <Image
          src="/goal1.jpg"
          alt="Goal 1"
          width={500}
          height={300}
          className="w-full h-60 object-cover"
        />
        <div className="p-4">
          <h2 className="font-bold text-xl">Fitness Goal</h2>
          <p className="text-gray-600">
            Stay healthy and active every day.
          </p>
        </div>
      </div>

      <div className="bg-white shadow rounded overflow-hidden">
        <Image
          src="/goal2.jpg"
          alt="Goal 2"
          width={500}
          height={300}
          className="w-full h-60 object-cover"
        />
        <div className="p-4">
          <h2 className="font-bold text-xl">Career Goal</h2>
          <p className="text-gray-600">
            Become a successful developer.
          </p>
        </div>
      </div>

    </section>
  );
}