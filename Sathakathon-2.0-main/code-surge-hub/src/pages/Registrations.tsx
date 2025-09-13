import { useEffect, useState } from "react";

const Registrations = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/registrations")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">All Registrations</h2>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Phone</th>
            <th className="border p-2">University</th>
            <th className="border p-2">Interests</th>
          </tr>
        </thead>
        <tbody>
          {data.map((reg: any, idx) => (
            <tr key={idx}>
              <td className="border p-2">{reg.name}</td>
              <td className="border p-2">{reg.email}</td>
              <td className="border p-2">{reg.phone}</td>
              <td className="border p-2">{reg.university}</td>
              <td className="border p-2">{reg.interests}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Registrations;
